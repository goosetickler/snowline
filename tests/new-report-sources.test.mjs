import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const c=vm.createContext({});
vm.runInContext(fs.readFileSync('worker/report-adapters.js','utf8')+';globalThis.factory=createExtendedReportProviders;',c);
const numeric=v=>v===null||v===undefined||v===''||!Number.isFinite(+v)||+v<0?null:+v;
const text=s=>s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const p=c.factory({numeric,text})._parsers;
const config=JSON.parse(fs.readFileSync('config/resort-services.json')).resorts;
const fixture=name=>fs.readFileSync('tests/fixtures/'+name,'utf8');
test('Sunshine XML converts actual base, never season snowfall, and preserves reported counts',()=>{
 const r=p.parseSkiBig3(fixture('sunshine.xml'),{});
 assert.equal(r.updatedAt,'2026-11-21T14:39:22.000Z');assert.equal(r.baseDepthIn,11);assert.equal(r.newSnow24In,0);assert.equal(r.liftsOpen,3);assert.equal(r.liftsTotal,12);assert.equal(r.trailsOpen,8);
 assert.equal(p.parseSkiBig3(fixture('sunshine.xml').replace(/<base-lower>[\s\S]*?<\/base-lower>/,''),{}).baseDepthIn,null);
 assert.throws(()=>p.parseSkiBig3('<!DOCTYPE conditions><conditions/>',{}),/Invalid/);
 assert.throws(()=>p.parseSkiBig3('<conditions><lifts-open>3</lifts-open></conditions>',{}),/timestamp/);
});
test('four RCR reports retain resort identity, real zeroes, explicit offset and missing values',()=>{
 for(const [slug,id] of [['fernie','epic-bc-fernie-alpine-resort'],['kicking-horse','epic-bc-kicking-horse-mountain-resort'],['kimberley','epic-bc-kimberley-alpine-resort'],['nakiska','epic-ab-nakiska-ski-area']]){
  const raw=JSON.parse(fixture(slug+'-snow.json')),report=config[id].report,r=p.parseRcr(raw,report);
  assert.equal(r.liftsOpen,0);assert.equal(r.liftsTotal,report.liftsTotal);assert.ok(r.updatedAt.endsWith('Z'));
  assert.throws(()=>p.parseRcr(raw,{feedName:'Another resort'}),/identity/);
  assert.throws(()=>p.parseRcr({...raw,saveDate:''},report),/timestamp/);
 }
 const raw=JSON.parse(fixture('fernie-snow.json')),r=p.parseRcr(raw,config['epic-bc-fernie-alpine-resort'].report);
 assert.equal(r.updatedAt,'2026-11-20T22:30:34.000Z');assert.equal(r.newSnow24In,0.8);assert.equal(r.baseDepthIn,3.9);assert.equal(r.operatingStatus,'Temporarily Closed');
 const empty=p.parseRcr({...raw,newSnow24:'',snowPack:'  ',runsOpen:''},config['epic-bc-fernie-alpine-resort'].report);assert.equal(empty.newSnow24In,null);assert.equal(empty.baseDepthIn,null);assert.equal(empty.trailsOpen,null);
});
const statusContext=vm.createContext({});vm.runInContext(fs.readFileSync('public/resort-status.js','utf8'),statusContext);
const resolve=statusContext.SnowlineStatus.resolve,now=Date.parse(config['ikon-co-copper-mountain-resort'].seasonStatus.checkedAt)+60000;
test('status never derives winter opening from lifts, and expires dated assertions',()=>{
 assert.equal(resolve({report:{}},{liftsOpen:5,updatedAt:'2026-11-21T16:00:00Z'},now).state,'unknown');
 assert.equal(resolve(config['ikon-co-copper-mountain-resort'],null,now).label,'Season open');
 assert.equal(resolve(config['ikon-co-copper-mountain-resort'],null,Date.parse('2026-11-24T16:00:00Z')).state,'unknown');
 const ab=config['ikon-ak-alyeska-resort'];assert.match(resolve(ab,null,now).label,/Preseason.*Nov 28/);
 assert.equal(resolve(ab,null,Date.parse('2026-11-28T00:00:00Z')).state,'unknown');
});
test('fresh explicit status overrides audit; stale and future-dated reports cannot imply open',()=>{
 const c=config['epic-ab-nakiska-ski-area'],r={operatingStatus:'Open',updatedAt:'2026-11-21T16:05:28Z',reportMessage:'Preview Weekend #3'};
 assert.equal(resolve(c,r,now).label,'Preview open');
 assert.equal(resolve(c,{...r,updatedAt:'2026-11-18T16:05:28Z'},now).state,'projected');
 assert.equal(resolve(c,{...r,updatedAt:'2027-01-01T16:05:28Z'},now).state,'projected');
 const fernie=config['epic-bc-fernie-alpine-resort'];assert.equal(resolve(fernie,{operatingStatus:'Temporarily Closed',updatedAt:'2026-11-21T16:00:00Z'},now).state,'preseason');
 assert.equal(resolve({report:{}},{operatingStatus:'Temporarily Closed',updatedAt:'2026-11-21T16:00:00Z'},now).state,'temporary-closed');
});
test('new providers run through Worker API and share cached source data',async()=>{
 const original=globalThis.fetch;let calls=0;
 globalThis.fetch=async url=>{calls++;if(url==='https://xml.skibanff.com/')return new Response(fixture('sunshine.xml'));if(url.includes('skifernie.com/'))return Response.json(JSON.parse(fixture('fernie-snow.json')));throw Error('Unexpected URL')};
 try{const {default:worker}=await import('../dist/server/index.js?new-sources');const ctx={waitUntil:p=>p.catch(()=>{})};const get=id=>worker.fetch(new Request('https://example.com/api/resorts/'+id+'/report'),{},ctx);
 const a=await (await get('ikon-ab-banff-sunshine')).json();assert.equal(a.baseDepthIn,11);assert.equal(a.liftsTotal,12);const b=await (await get('epic-bc-fernie-alpine-resort')).json();assert.equal(b.operatingStatus,'Temporarily Closed');assert.equal(b.baseDepthIn,3.9);await get('ikon-ab-banff-sunshine');await get('epic-bc-fernie-alpine-resort');assert.equal(calls,2);
 }finally{globalThis.fetch=original}
});

test('aggregate opening dates never establish operations, and resort notices override projections',()=>{
 const kirkwood=config['epic-ca-kirkwood'];assert.equal(resolve(kirkwood,null,now).state,'projected');assert.match(resolve(kirkwood,null,now).label,/Projected opening/);
 const heavenly=config['epic-ca-heavenly'];assert.equal(resolve(heavenly,null,now).state,'projected');assert.notEqual(resolve(heavenly,null,now).state,'open');
 assert.equal(resolve(kirkwood,{operatingStatus:'Temporarily Closed',updatedAt:'2026-11-21T17:00:00Z'},now).state,'temporary-closed');
 assert.equal(config['epic-co-telluride'].seasonStatus.openingDate,'2026-12-05');
 assert.equal(resolve(config['ikon-ca-bear-mountain'],null,now).label,'Opening date TBA');
 assert.equal(resolve(config['ikon-ca-palisades-tahoe'],null,now).label,'Opening unconfirmed');
 assert.equal(config['ikon-on-blue-mountain'].seasonStatus.openingDate,'2026-12-10');assert.equal(config['ikon-pa-blue-mountain-resort'].seasonStatus.openingDate,'2026-12-04');
});

test('Lake Louise page uses upper-plot measurements and keeps unknown lift inventory absent',()=>{
 const html='<div>Updated: Saturday, November 21, 2026 at 8:00 AM</div><div class="obj-condition-body mt-40"><p>Four lifts are serving winter terrain.</p></div> Upper Mountain Snowfall November 21, 2026 | 8:00 am 0 cm 0.00 in Overnight 0 cm 0.00 in Last 24 Hours 28 cm 11.02 in Base 44 cm 17.32 in This Season Mid Mountain Snowfall 99 cm 38.98 in Base 4 Lifts Open 6 Runs Open';
 const r=p.parseLouise(html);assert.equal(r.baseDepthIn,11);assert.equal(r.newSnow24In,0);assert.equal(r.liftsOpen,4);assert.equal(r.liftsTotal,null);assert.equal(r.updatedAt,'2026-11-21T14:00:00.000Z');assert.equal(r.reportMessage,'Four lifts are serving winter terrain.');assert.throws(()=>p.parseLouise('No current report'),/timestamp/);
});
test('Sun Peaks parser ignores commented legacy measurements and separates base from alpine depth',()=>{
 const html='Snow Conditions Updated November 21st at 5:42am <!--New Snow 9 cm 24 Hr 9 cm--> New Snow * 0 cm 24 Hr 0 cm 48 Hr 0 cm 7 Days 1 cm Snow Base Mid Mountain 19 cm Alpine 26 cm lifts Open 0 /12';
 const r=p.parseSunPeaks(html,2026);assert.equal(r.newSnow24In,0);assert.equal(r.baseDepthIn,7.5);assert.equal(r.liftsOpen,0);assert.equal(r.liftsTotal,12);assert.equal(r.updatedAt,'2026-11-21T12:42:00.000Z');assert.throws(()=>p.parseSunPeaks(html),/timestamp/);
});
test('Panorama operations preserve an older source date rather than adopting current weather dates',()=>{
 const html='Weather Forecast 10:06am 21 November, 2026 New Snow cm 24 Hours 0 /145 Trails Open 0 /10 Lifts Open Updated at 2:17 PM 2 November, 2026';
 const r=p.parsePanorama(html);assert.equal(r.updatedAt,'2026-11-02T21:17:00.000Z');assert.equal(r.liftsOpen,0);assert.equal(r.liftsTotal,10);assert.equal(r.baseDepthIn,null);assert.equal(r.newSnow24In,null);assert.throws(()=>p.parsePanorama('0 /10 Lifts Open'),/unavailable/);
});
