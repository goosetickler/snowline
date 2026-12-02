import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync('public/static-services.js','utf8');
function setup(fetch,provider='noaa',daily=null){
 const window={RESORT_SERVICES:{resorts:{resort:{weather:{provider,coordinates:[37,-119],endpoints:{forecast:'https://api.weather.gov/forecast',forecastGridData:'https://api.weather.gov/grid'}},roads:{label:'Caltrans',sourceUrl:'https://quickmap.dot.ca.gov/'},cameras:{fallbackUrl:'https://official.example/cameras',cameras:[{id:'one',embedUrl:'https://watch.hdrelay.io/embed/one'}]}}}}};
 window.SnowlineDaily=daily;
 vm.runInNewContext(source,{window,location:{hostname:'goosetickler.github.io'},URL,Date,AbortSignal,fetch});return window.SnowlineStatic;
}
test('Pages resolves NOAA grids, shares concurrent requests and refreshes on demand',async()=>{
 let calls=0;const api=setup(async url=>{calls++;return {ok:true,json:async()=>url.includes('/points/')?{properties:{forecast:'https://api.weather.gov/forecast',forecastGridData:'https://api.weather.gov/grid'}}:url.endsWith('/forecast')?{properties:{periods:[{name:'Today'}]}}:{properties:{}}}});
 assert.equal(api.enabled(),true);
 const [a,b]=await Promise.all([api.weather('resort'),api.weather('resort')]);
 assert.equal(a,b);assert.equal(calls,3);assert.equal(a.forecast.properties.periods.length,1);
 await api.weather('resort');assert.equal(calls,3);
 await api.weather('resort',true);assert.equal(calls,6);
});
test('NOAA point or snowfall-grid failure does not discard a usable forecast',async()=>{
 const api=setup(async url=>{if(!url.endsWith('/forecast'))throw Error('upstream unavailable');return {ok:true,json:async()=>({properties:{periods:[{name:'Tonight'}]}})}});
 const data=await api.weather('resort');assert.equal(data.grid,null);assert.equal(data.forecast.properties.periods[0].name,'Tonight');
});
test('ECCC uses the official public community endpoint',async()=>{
 let requested;const api=setup(async url=>{requested=new URL(url);return {ok:true,json:async()=>({features:[]})}},'eccc');
 const data=await api.weather('resort');assert.equal(data.provider,'eccc');assert.equal(requested.origin,'https://api.weather.gc.ca');assert.ok(requested.searchParams.has('bbox'));
});
test('static roads and configured cameras work without nonexistent API requests',async()=>{
 const api=setup(()=>{throw Error('must not fetch')});
 assert.equal(api.roads('resort').live,false);assert.equal(api.roads('resort').sourceUrl,'https://quickmap.dot.ca.gov/');
 assert.equal((await api.cameras('resort')).cameras[0].provider,'embed');
});
test('Pages redirects to canonical entry, which loads the adapter before weather',()=>{
 const entry=fs.readFileSync('index.html','utf8');
 assert.ok(entry.includes('location.replace("./public/index.html"+location.search+location.hash)'));
 assert.ok(entry.includes('href="./public/index.html"'));
 const html=fs.readFileSync('public/index.html','utf8');
 const adapter=html.indexOf('static-services.js'),weather=html.indexOf('weather.js');
 assert.ok(adapter>=0 && weather>adapter);
 assert.ok(html.includes('weather.js?v=pages-1'));
});

test('Pages restores discovered YouTube cameras from the shared daily snapshot',async()=>{
 const catalog={checkedAt:new Date().toISOString(),fallbackUrl:'https://official.example/cameras',cameras:[{id:'abcdefghijk',provider:'youtube',name:'Summit'}]};
 const api=setup(()=>{throw Error('must not fetch')},'noaa',{load:async()=>({cameras:{resort:catalog}})});
 assert.equal((await api.cameras('resort')).cameras[0].provider,'youtube');
 catalog.checkedAt=new Date(Date.now()-8*86400000).toISOString();
 assert.equal((await api.cameras('resort')).cameras[0].provider,'embed');
});
