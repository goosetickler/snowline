import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const context=vm.createContext({Intl,Date,URL,Map,JSON,Number,Error});
vm.runInContext(fs.readFileSync('worker/services.js','utf8')+';globalThis.adapter=resortServices;',context);
const adapter=context.adapter;
test('Caltrans timestamps honor Pacific daylight saving',()=>{
 assert.equal(adapter.pacific('2026-11-20','12:00:00'),'2026-11-20T20:00:00.000Z');
 assert.equal(adapter.pacific('2026-07-20','12:00:00'),'2026-07-20T19:00:00.000Z');
 assert.equal(adapter.pacific('bad','time'),null);
});
test('regional highway parsing preserves the specific closure and omits unrelated regions',()=>{
 const html='<h3>SR 203</h3><p><strong>[IN THE CENTRAL CALIFORNIA AREA]</strong>Is closed from the Mammoth Mountain Inn to the county line for winter.</p><p>Chains or snow tires required.</p><p><strong>[IN THE NORTHERN CALIFORNIA AREA]</strong>Unrelated notice.</p><hr />';
 const notices=adapter.notices(html,{number:'203',regions:['CENTRAL CALIFORNIA']});
 assert.equal(notices.length,2);assert.match(notices[0].text,/Mammoth Mountain Inn/);
 assert.throws(()=>adapter.notices('Changed upstream format',{number:'203',regions:[]}));
});
test('camera discovery deduplicates video IDs and ignores untrusted links',()=>{
 const cam=(id,title,href)=>({fields:{YoutubeId:{value:id},Title:{value:title},Link:{value:{href}}}});
 const html='<script id="__NEXT_DATA__">'+JSON.stringify({cams:[cam('awxz_oIlJE0','Summit','/summit'),cam('awxz_oIlJE0','The Summit','/summit'),cam('m4u2kGpkYD4','Other','https://other.example/camera')]})+'</script>';
 const cameras=adapter.youtubeCatalog(html,'https://www.mammothmountain.com/cameras');assert.equal(cameras.length,1);assert.equal(cameras[0].name,'The Summit');
});
test('routes share cached upstream files; unsupported resorts fail explicitly',async()=>{
 let calls=0;const original=globalThis.fetch;
 globalThis.fetch=async url=>{calls++;if(url.includes('ccStatus'))return Response.json({data:[]});return new Response('<h3>'+(url.includes('395')?'US 395':'SR 203')+'</h3><p><strong>[IN THE CENTRAL CALIFORNIA AREA]</strong>No traffic restrictions are reported for this area.</p><hr />')};
 try{const {default:worker}=await import('../dist/server/index.js?services-test');const ctx={waitUntil:p=>p.catch(()=>{})};const get=path=>worker.fetch(new Request('https://example.com'+path),{},ctx);
 const first=await get('/api/resorts/ikon-ca-mammoth-mountain/roads');assert.equal(first.status,200);const data=await first.json();assert.equal(data.routes.length,2);assert.ok(data.routes.every(r=>r.chainStatus==='unknown'),'missing checkpoints must not imply no restrictions');assert.ok(data.routes.every(r=>!('html' in r)));
 const before=calls;await get('/api/resorts/ikon-ca-mammoth-mountain/roads');assert.equal(calls,before);
 assert.equal((await get('/api/resorts/unconfigured/roads')).status,404);
 }finally{globalThis.fetch=original}
});

test('Vail embedded JSON parser handles braces in strings and newer duplicate payloads',()=>{
 const html='FR.snowReportData = {"text":"snow {report}","BaseDepth":{"Inches":"25"}}; FR.snowReportData = {"text":"newer","BaseDepth":{"Inches":"30"}};';
 assert.equal(adapter.frObject(html,'snowReportData').BaseDepth.Inches,'30');
});
test('Supported resort configurations use unique weather points and correct provider assignments',()=>{
 const config=JSON.parse(fs.readFileSync('config/resort-services.json')).resorts;
 assert.equal(Object.keys(config).length,105);
 assert.ok(new Set(Object.values(config).map(c=>c.weather.coordinates.join(','))).size>=100);
 for(const c of Object.values(config)){assert.ok(['noaa','eccc'].includes(c.weather.provider));assert.ok(c.weather.coordinates.every(Number.isFinite));assert.ok(c.roads.sourceUrl?.startsWith('https://')||c.roads.routes?.length);assert.ok(c.cameras.fallbackUrl.startsWith('https://'));}
 assert.equal(config['epic-ca-heavenly'].report.provider,'vail-page');assert.equal(config['ikon-ca-june-mountain'].report.feedName,'June Mountain');assert.equal(config['ikon-ca-sierra-at-tahoe'].report.provider,'sierra-page');
});
test('weather caches and DOM updates are isolated by resort ID',async()=>{
 const queries=[],now=Date.now();const cached={fetchedAt:now,forecast:{properties:{periods:[{startTime:new Date(now-1000).toISOString(),endTime:new Date(now+86400000).toISOString(),isDaytime:true,temperature:20,shortForecast:'Snow'}]}},grid:null};
 const config=JSON.parse(fs.readFileSync('config/resort-services.json'));
 const context=vm.createContext({window:{RESORT_SERVICES:config},localStorage:{getItem:()=>JSON.stringify(cached)},document:{querySelectorAll:q=>{queries.push(q);return[]}},Intl,Date,Map,Set,Number,JSON,AbortSignal,fetch:()=>{throw Error('Fresh cache should avoid network')}});
 vm.runInContext(fs.readFileSync('public/weather.js','utf8'),context);
 await context.window.SnowlineWeather.load('ikon-ca-june-mountain');assert.ok(queries.every(q=>q.includes('ikon-ca-june-mountain')));
 queries.length=0;await context.window.SnowlineWeather.load('epic-ca-heavenly');assert.ok(queries.every(q=>q.includes('epic-ca-heavenly')));
});

test('Sierra report keeps summit snowfall separate from base depth and preserves zero lifts',()=>{
 const report=adapter.sierraReport('<p>24 Hour Snowfall</p><p>Summit Base</p><p>24 Hour</p><p>11&#8243;</p><p>9&#8243;</p><p>Depth</p><p>46&#8243;</p><p>39&#8243;</p><p>Lifts Open</p><p>0 /14</p><p>Fri Nov 20, 2026 12:29 PM</p>');
 assert.equal(report.newSnow24In,11);assert.equal(report.baseDepthIn,39);assert.equal(report.liftsOpen,0);assert.equal(report.liftsTotal,14);assert.equal(report.updatedAt,'2026-11-20T20:29:00.000Z');
 assert.throws(()=>adapter.sierraReport('Changed format'));
});
test('Vail published summary fills empty lift lists without inventing counts',()=>{
 assert.equal(adapter.liftSummary('<div>0 / 13</div><p>Lifts Open</p>').total,13);
 assert.equal(adapter.liftSummary('0 / 0 Lifts Open'),null);assert.equal(adapter.liftSummary('14 / 13 Lifts Open'),null);
});
test('outage snapshots expire after 24 hours and retain source observation dates',async()=>{
 const id='epic-ca-heavenly',now=Date.now();const config=JSON.parse(fs.readFileSync('config/resort-services.json'));
 const snapshot={resortId:id,updatedAt:new Date(now-3600000).toISOString(),liftsUpdatedAt:new Date(now-7200000).toISOString(),baseDepthIn:25};
 const context=vm.createContext({Intl,Date,URL,Request,Response,Map,JSON,Number,Error,AbortSignal,console:{warn:()=>{}},SERVICE_CONFIG:config,REPORT_SNAPSHOTS:{[id]:snapshot},fetch:async()=>{throw Error('Upstream failure')},json:data=>data});
 vm.runInContext(fs.readFileSync('worker/services.js','utf8')+';globalThis.adapter=resortServices;',context);
 const request=new Request('https://example.com/api/resorts/'+id+'/report');const result=await context.adapter.handle(request,{waitUntil:()=>{}});
 assert.equal(result.snapshot,true);assert.equal(result.updatedAt,snapshot.updatedAt);assert.equal(result.liftsUpdatedAt,snapshot.liftsUpdatedAt);assert.equal(result.baseDepthIn,25);
 snapshot.updatedAt=new Date(now-86400001).toISOString();const expired=await context.adapter.handle(request,{waitUntil:()=>{}});assert.ok(expired.error);assert.equal(expired.baseDepthIn,undefined);
});
test('all California terrain summaries match their separately loaded map geometry',()=>{
 const resorts=JSON.parse(fs.readFileSync('public/resorts.json')).resorts;
 const ca=resorts.filter(r=>r.state==='CA');assert.equal(ca.length,10);
 for(const r of ca){assert.ok(r.map?.data);const g=JSON.parse(fs.readFileSync('public/'+r.map.data.replace('./','')));assert.ok(g.features.length>0,r.name);assert.equal(r.terrain.runs,g.features.filter(f=>f.properties.kind==='trail').length);assert.equal(r.terrain.lifts,g.features.filter(f=>f.properties.kind==='lift').length);assert.equal(new Set(g.features.map(f=>f.properties.id)).size,g.features.length);for(const f of g.features){assert.equal(f.geometry.type,'LineString');assert.ok(f.geometry.coordinates.length>=2);assert.ok(f.geometry.coordinates.every(p=>p.length===2&&p.every(Number.isFinite)));}assert.ok(g.attribution);assert.equal(g.license,'ODbL-1.0');}
});
test('snow intensity follows explicit forecast wording, not probability',()=>{
 const context=vm.createContext({window:{RESORT_SERVICES:{resorts:{}}},Map});vm.runInContext(fs.readFileSync('public/weather.js','utf8')+';globalThis.intensity=snowIntensity;',context);
 assert.equal(context.intensity({shortForecast:'Light Snow',probabilityOfPrecipitation:{value:100}}),'light');
 assert.equal(context.intensity({shortForecast:'Heavy Snow',probabilityOfPrecipitation:{value:30}}),'heavy');
 assert.equal(context.intensity({shortForecast:'Snow',detailedForecast:'The snow may be heavy at times.'}),'heavy');
 assert.equal(context.intensity({shortForecast:'Snow',probabilityOfPrecipitation:{value:100}}),'steady');
 assert.equal(context.intensity({shortForecast:'Flurries'}),'light');
});
test('Pacific Northwest resorts have isolated terrain, weather, cameras and official road sources',()=>{
 const all=JSON.parse(fs.readFileSync('public/resorts.json')).resorts,config=JSON.parse(fs.readFileSync('config/resort-services.json')).resorts;
 const pnw=all.filter(r=>['OR','WA'].includes(r.state));assert.equal(pnw.length,6);
 for(const r of pnw){assert.ok(r.site&&r.cam&&r.trailMap);const c=config[r.id];assert.ok(c.weather.endpoints.forecast);assert.ok(c.cameras.cameras.length>=2);assert.ok(c.roads.sourceUrl.startsWith('https://'));assert.ok(c.report.sourceUrl);if(!r.map){assert.equal(r.custom,true);assert.equal(c.availability.terrain,'official-map');continue}const g=JSON.parse(fs.readFileSync('public/'+r.map.data.replace('./','')));assert.ok(g.features.length>20);assert.equal(r.terrain.runs+r.terrain.lifts,g.features.length);}
 const summit=JSON.parse(fs.readFileSync('public/data/maps/the-summit-at-snoqualmie.geojson')),alpental=JSON.parse(fs.readFileSync('public/data/maps/alpental.geojson'));const ids=new Set(summit.features.map(f=>f.properties.id));assert.equal(alpental.features.filter(f=>ids.has(f.properties.id)).length,0,'Alpental must not be counted in both resort maps');
 assert.equal(config['ikon-wa-crystal-mountain'].roads.passName,'Crystal to Greenwater SR 410');
});
test('WSDOT chooses the resort approach and never equates Chinook closure with Crystal access',()=>{
 const cfg={passName:'Crystal to Greenwater SR 410',sourceUrl:'https://wsdot.com/travel/real-time/mountainpasses/5'};
 const feed={features:[{attributes:{PassName:'Chinook Pass',RoadCondition:'Closed'}},{attributes:{PassName:cfg.passName,RoadCondition:'Bare and Wet.',DisplayDate:null,TravelDirection1:'Eastbound',PublicMessage1:'Traction Tires Advised'}}]};const routes=adapter.wsdotRoutes(feed,cfg,'2026-11-21T00:00:00Z');assert.equal(routes.length,1);assert.equal(routes[0].chainStatus,'unknown');assert.equal(routes[0].sourceUpdatedAt,null);assert.ok(routes[0].notices.some(n=>/Traction Tires/.test(n.text)));assert.ok(routes[0].notices.every(n=>!n.text.includes('Closed')));
 assert.throws(()=>adapter.wsdotRoutes({features:[]},cfg,''));
});
test('TripCheck parsing keeps only Century Drive details and source timestamps',()=>{
 const html='<div id="rcResultHeadingHWY372"></div><div class="result-detail"><h4>HWY372: MP 9 to 21.98</h4><dl><dt>Pavement Condition</dt><dd>Packed Snow</dd><dt>Last Updated</dt><dd>11/20/2026 5:00 PM</dd></dl></div><div class="panel panel-default"><div class="result-detail"><h4>US97</h4><dt>Comments</dt><dd>Unrelated closure</dd></div></div>';
 const notices=adapter.tripcheckNotices(html);assert.equal(notices.length,1);assert.match(notices[0].text,/Packed Snow/);assert.match(notices[0].text,/Last Updated/);assert.doesNotMatch(notices[0].text,/Unrelated/);assert.throws(()=>adapter.tripcheckNotices('No report'));
});
test('region choices follow pass membership and count enabled resorts',()=>{
 const context=vm.createContext({window:{},URL,Map,Set});vm.runInContext(fs.readFileSync('public/resort-ui.js','utf8'),context);const ui=context.window.SnowlineUI,resorts=JSON.parse(fs.readFileSync('public/resorts.json')).resorts,services=JSON.parse(fs.readFileSync('config/resort-services.json')).resorts;
 const all=ui.regionOptions(resorts,services);assert.equal(resorts.filter(r=>ui.supported(r,services)).length,105);assert.equal(all.reduce((n,r)=>n+r.supportedCount,0),105);assert.ok(all.some(r=>r.country==='Canada'));assert.equal(all.find(r=>r.value==='CA').label,'California (10)');assert.equal(all.find(r=>r.value==='OR').label,'Oregon (2)');assert.equal(all.find(r=>r.value==='WA').label,'Washington (4)');
 const epic=ui.regionOptions(resorts,services,'Epic');assert.ok(!epic.some(r=>r.value==='OR'));assert.equal(epic.find(r=>r.value==='CA').supportedCount,3);assert.equal(epic.find(r=>r.value==='WA').supportedCount,1);
 assert.ok(all.every(g=>resorts.some(r=>r.state===g.value&&ui.eligible(r))));assert.equal(ui.eligible({passName:'Other',country:'United States',state:'TX'}),false);
 assert.ok(epic.every(g=>resorts.some(r=>r.state===g.value&&r.passName==='Epic')));assert.ok(epic.some(r=>r.value==='CO'));assert.ok(epic.some(r=>r.value==='BC'));const fictional={...resorts.find(r=>r.state==='OR'),id:'new-resort',state:'ZZ',location:'Unsupported region'};assert.ok(!ui.regionOptions([fictional],services).length);assert.equal(ui.regionOptions([fictional],{...services,'new-resort':{weather:{}}})[0].value,'ZZ');
});
test('directions select the device map provider and leave origin/location handling to Maps',()=>{
 const context=vm.createContext({window:{},URL,Map});vm.runInContext(fs.readFileSync('public/resort-ui.js','utf8'),context);const direction=context.window.SnowlineUI.directions;const r={name:'Mammoth Mountain',location:'California',country:'United States',directionsQuery:'Mammoth Mountain Main Lodge, Mammoth Lakes, California'};
 for(const platform of ['iPhone','iPad','MacIntel']){const result=direction(r,{platform});const url=new URL(result.url);assert.equal(result.provider,'Apple Maps');assert.equal(url.hostname,'maps.apple.com');assert.equal(url.searchParams.get('mode'),'driving');assert.equal(url.searchParams.get('destination'),r.directionsQuery);assert.ok(!url.searchParams.has('source'));}
 const result=direction(r,{userAgent:'Mozilla/5.0 (Linux; Android 17)',platform:'Linux armv8l'}),url=new URL(result.url);assert.equal(result.provider,'Google Maps');assert.equal(url.searchParams.get('api'),'1');assert.equal(url.searchParams.get('destination'),r.directionsQuery);assert.ok(!url.searchParams.has('origin'));assert.equal(url.searchParams.get('travelmode'),'driving');
 const other=direction({name:'Hidden Valley',location:'Missouri',country:'United States'},{});assert.match(new URL(other.url).searchParams.get('destination'),/Missouri/);
});
