import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const id='custom-or-willamette-pass',origin='https://goosetickler.github.io';
const config=JSON.parse(fs.readFileSync('config/resort-services.json'));
const roadConfig=config.resorts[id].roads;
const fixture=station=>`<div class="result-detail"><h4>ORE58: MP 48.7 to 69.52 <span>WILLAMETTE PASS</span></h4><p class="mountain-pass-report-station">Station ${station}</p><dl><dt>Pavement Condition</dt><dd>Spots of Ice</dd><dt>Chain Restrictions</dt><dd>Carry Chains or Traction Tires</dd><dt>Commercial Restrictions</dt><dd><No Restriction></dd><dt>Last Updated</dt><dd>12/02/2026 3:36 PM</dd></dl></div>`;
function parser(){const c=vm.createContext({Intl,Date,URL,Map,JSON,Number,Error});vm.runInContext(fs.readFileSync('worker/services.js','utf8')+';globalThis.service=resortServices',c);return c.service;}
function frontend(fetch,staticMode=true){
 const window={RESORT_SERVICES:config,SnowlineStatic:{enabled:()=>staticMode,roads:resortId=>({resortId,live:false,routes:[]})}};
 vm.runInNewContext(fs.readFileSync('public/road-api.js','utf8'),{window,fetch,URL,Map,AbortSignal,location:{href:'https://goosetickler.github.io/snowline/public/index.html'}});
 return window.SnowlineRoadAPI;
}

test('Willamette road parser preserves chain notices and Pacific observation times',()=>{
 const routes=parser().tripcheckPassRoutes(fixture(460)+fixture(465),roadConfig,'2026-12-03T01:00:00Z');
 assert.equal(routes.length,2);assert.equal(routes[0].sourceUpdatedAt,'2026-12-02T23:36:00.000Z');
 assert.equal(routes[0].chainStatus,'unknown');assert.equal(routes[0].noticesStale,false);
 assert.ok(routes[0].notices.some(n=>n.text==='Chain Restrictions: Carry Chains or Traction Tires'));
 assert.ok(routes[0].notices.some(n=>n.text==='Commercial Restrictions: No restriction'));
});
test('incomplete, changed and future-dated TripCheck reports fail instead of looking clear',()=>{
 const p=parser();
 assert.throws(()=>p.tripcheckPassRoutes(fixture(460),roadConfig,'2026-12-03T01:00:00Z'));
 assert.throws(()=>p.tripcheckPassRoutes('Changed source',roadConfig,'2026-12-03T01:00:00Z'));
 assert.throws(()=>p.tripcheckPassRoutes(fixture(460)+fixture(465),roadConfig,'2026-12-02T22:00:00Z'));
 const stale=p.tripcheckPassRoutes(fixture(460)+fixture(465),roadConfig,'2026-12-03T08:00:00Z');assert.ok(stale.every(r=>r.noticesStale));
});
test('Pages sends roads to the backend, omits credentials and shares concurrent requests',async()=>{
 const calls=[],api=frontend(async(url,options)=>{calls.push({url,options});return Response.json({resortId:id,routes:[{label:'OR58'}],live:true});});
 const [a,b]=await Promise.all([api.load(id),api.load(id)]);
 assert.equal(a,b);assert.equal(calls.length,1);assert.equal(calls[0].url,'https://snowline-california.mkrystek.chatgpt.site/api/resorts/'+id+'/roads');
 assert.equal(calls[0].options.credentials,'omit');assert.equal(calls[0].options.cache,'no-store');assert.equal(calls[0].options.headers.Accept,'application/json');assert.equal(Object.keys(calls[0].options.headers).length,1);
 assert.equal(a.live,true);
});
test('network errors and invalid resort responses can be retried and never become clear reports',async()=>{
 let calls=0;const api=frontend(async()=>{calls++;if(calls===1)throw Error('offline');return Response.json({resortId:'other-resort',routes:[]});});
 await assert.rejects(api.load(id),/offline/);await assert.rejects(api.load(id),/Invalid road report/);assert.equal(calls,2);
 const privateAPI=frontend(async()=>new Response('Sign in',{status:401}));await assert.rejects(privateAPI.load(id),/unavailable/);
});
test('official-link-only regions make no backend requests',async()=>{
 const api=frontend(()=>{throw Error('must not fetch')});
 const linked=Object.keys(config.resorts).find(key=>config.resorts[key].roads.provider==='link');
 assert.equal((await api.load(linked)).live,false);
});
test('hosted app keeps same-origin roads and the public entry loads the road connector',async()=>{
 let url;await frontend(async value=>{url=value;return Response.json({resortId:id,routes:[]});},false).load(id);
 assert.equal(url,'https://goosetickler.github.io/snowline/public/api/resorts/'+id+'/roads');
 const html=fs.readFileSync('public/index.html','utf8');assert.ok(html.indexOf('road-api.js')<html.indexOf('resort-services.js'));
});
test('road API allows only the GitHub app origin and supports its preflight and errors',async()=>{
 const {default:worker}=await import('../dist/server/index.js?live-road-cors');
 const request=(method,source,path='/api/resorts/unconfigured/roads')=>worker.fetch(new Request('https://backend.example'+path,{method,headers:source?{Origin:source}:{}}),{},{waitUntil:()=>{}});
 const preflight=await request('OPTIONS',origin);assert.equal(preflight.status,204);assert.equal(preflight.headers.get('Access-Control-Allow-Origin'),origin);assert.equal(preflight.headers.get('Access-Control-Allow-Credentials'),null);
 assert.equal((await request('GET','https://unrelated.example')).status,403);
 const missing=await request('GET',origin);assert.equal(missing.status,404);assert.equal(missing.headers.get('Access-Control-Allow-Origin'),origin);assert.equal(missing.headers.get('Vary'),'Origin');
 assert.equal((await request('GET',origin,'/api/resorts/unconfigured/weather')).headers.get('Access-Control-Allow-Origin'),null);
});
test('Willamette live endpoint returns scoped roads and caches its upstream page',async()=>{
 const original=globalThis.fetch;let calls=0;globalThis.fetch=async()=>{calls++;return new Response(fixture(460)+fixture(465));};
 try{const {default:worker}=await import('../dist/server/index.js?willamette-live-test');const ctx={waitUntil:()=>{}};
 const get=()=>worker.fetch(new Request('https://backend.example/api/resorts/'+id+'/roads',{headers:{Origin:origin}}),{},ctx);
 const first=await get();assert.equal(first.status,200);const data=await first.json();assert.equal(data.live,true);assert.equal(data.routes.length,2);assert.equal(data.resortId,id);assert.equal(first.headers.get('Access-Control-Allow-Origin'),origin);
 await get();assert.equal(calls,1);assert.ok(!JSON.stringify(data).includes('API_KEY'));
 }finally{globalThis.fetch=original;}
});
