import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const load=(file,expose)=>{const c=vm.createContext({URL,Map,Date,Math,Error});vm.runInContext(fs.readFileSync(file,'utf8')+';globalThis.factory='+expose,c);return c.factory};
test('weather proxy shares cached forecast mapping and rejects foreign forecast URLs',async()=>{
 let calls=[];const cached=async(r,c,k,t,m,fn)=>({...await fn(),fetchedAt:'2026-11-21T00:00:00Z'});
 const make=load('worker/weather-service.js','createWeatherService');
 const service=make({cached,read:async url=>{calls.push(url);if(url.includes('/points/'))return {properties:{forecast:'https://api.weather.gov/gridpoints/BOU/1,1/forecast',forecastGridData:'https://api.weather.gov/gridpoints/BOU/1,1'}};return {properties:{periods:[{}]}}}});
 const result=await service({}, {}, 'test',{provider:'noaa',coordinates:[40,-105]});assert.equal(result.provider,'noaa');assert.equal(calls.length,3);assert.ok(result.forecast);
 const bad=make({cached,read:async()=>({properties:{forecast:'https://evil.example/forecast'}})});await assert.rejects(()=>bad({}, {}, 'test',{provider:'noaa',coordinates:[40,-105]}),/Invalid NWS/);
});
test('Canadian proxy uses bounded official GeoMet queries and keeps raw community location',async()=>{
 let query;const make=load('worker/weather-service.js','createWeatherService');const service=make({cached:async(r,c,k,t,m,fn)=>fn(),read:async url=>{query=new URL(url);return {features:[{geometry:{coordinates:[-122.96,50.12]}}]}}});
 const result=await service({}, {}, 'test',{provider:'eccc',coordinates:[50.1,-122.9]});assert.equal(query.hostname,'api.weather.gc.ca');assert.equal(query.searchParams.get('limit'),'100');assert.equal(result.provider,'eccc');assert.equal(result.features[0].geometry.coordinates[0],-122.96);
});
test('road provider without credentials returns a truthful official link and never calls upstream',async()=>{
 const make=load('worker/road-service.js','createRoadProviders');const providers=make({read:()=>{throw Error('Must not call API without credential')},cached:()=>{throw Error('Must not cache keyless request')}});const result=await providers.udot({}, {}, 'test',{sourceUrl:'https://udottraffic.utah.gov/',label:'UDOT',env:{}});assert.equal(result.live,false);assert.equal(result.routes.length,0);assert.equal(result.sourceUrl,'https://udottraffic.utah.gov/');assert.match(result.availability,/not configured/);
});

test('camera parser accepts official YouTube embed IDs and rejects unrelated iframe hosts',()=>{
 const c=vm.createContext({URL,Map,Date,Math,Error});vm.runInContext(fs.readFileSync('worker/services.js','utf8')+';globalThis.parse=resortServices.htmlCameras',c);
 const cams=c.parse('<iframe src="https://www.youtube.com/embed/awxz_oIlJE0" title="Summit"></iframe><iframe src="https://evil.example/embed/awxz_oIlJE0"></iframe>','https://resort.example/cams');assert.equal(cams.length,1);assert.equal(cams[0].provider,'youtube');assert.equal(cams[0].id,'awxz_oIlJE0');
});

test('MtnPowder uses a named mid-mountain station when base snow is missing, preserving real base zero',()=>{
 const c=vm.createContext({URL,Map,Date,Math,Error,Number,SERVICE_CONFIG:{resorts:{test:{name:'Test'}}}});vm.runInContext(fs.readFileSync('worker/services.js','utf8')+';globalThis.parse=resortServices.normalizeSnow',c);
 const report={LastUpdate:'2026-11-20T05:33:02-0700',BaseArea:{Name:'Base',Last24HoursIn:'--'},MidMountainArea:{Name:'Mid-Mountain',Last24HoursIn:'8'},SnowBaseRangeIn:'29'};
 const result=c.parse({SnowReport:report},'test',{},'2026-11-21T00:00:00Z');assert.equal(result.newSnow24In,8);assert.equal(result.newSnowLocation,'Mid-Mountain');report.BaseArea.Last24HoursIn='0';const zero=c.parse({SnowReport:report},'test',{},'2026-11-21T00:00:00Z');assert.equal(zero.newSnow24In,0);assert.equal(zero.newSnowLocation,'Base');
});

test('camera labels find sibling location headings after consent-delayed YouTube frames',()=>{
 const c=vm.createContext({URL,Map,Date,Math,Error});vm.runInContext(fs.readFileSync('worker/services.js','utf8')+';globalThis.parse=resortServices.htmlCameras',c);
 const html='<iframe data-src="https://www.youtube.com/embed/ta-4QZbfMXc?mute=1"></iframe><span class="heading-two"><br>Honeycomb Canyon</span><iframe data-src="https://www.youtube.com/embed/xNER0JHrqLg"></iframe><span class="heading-two">Powderhorn<br></span>';
 const cams=c.parse(html,'https://resort.example/cams');assert.equal(cams[0].name,'Honeycomb Canyon');assert.equal(cams[1].name,'Powderhorn');
});
test('thumbnail placeholders do not overwrite named cameras; unnamed cameras remain distinguishable',()=>{
 const c=vm.createContext({URL,Map,Date,Math,Error});vm.runInContext(fs.readFileSync('worker/services.js','utf8')+';globalThis.parse=resortServices.htmlCameras',c);
 const cams=c.parse('<iframe src="https://www.youtube.com/embed/ta-4QZbfMXc" title="Honeycomb Canyon"></iframe><img src="https://img.youtube.com/vi/ta-4QZbfMXc/default.jpg" alt="Resort camera"><iframe src="https://www.youtube.com/embed/xNER0JHrqLg"></iframe><iframe src="https://www.youtube.com/embed/Lnznapxh2xM"></iframe>','https://resort.example/cams');assert.equal(cams.length,3);assert.equal(cams[0].name,'Honeycomb Canyon');assert.equal(cams[1].name,'Camera 2');assert.equal(cams[2].name,'Camera 3');
});
test('camera names retain apostrophes within double-quoted attributes',()=>{
 const c=vm.createContext({URL,Map,Date,Math,Error});vm.runInContext(fs.readFileSync('worker/services.js','utf8')+';globalThis.parse=resortServices.htmlCameras',c);
 const cams=c.parse('<iframe src="https://www.youtube.com/embed/ta-4QZbfMXc" title="Skier\'s Plaza"></iframe>','https://resort.example/cams');assert.equal(cams[0].name,"Skier's Plaza");
});
