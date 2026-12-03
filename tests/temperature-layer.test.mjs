import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const window={};vm.runInNewContext(fs.readFileSync('public/temperature-layer.js','utf8'),{window,Date,Number,Math});const model=window.SnowlineTemperature;
test('elevation estimate preserves anchor and applies symmetric cooling without treating missing values as zero',()=>{
 const m=1000/3.280839895;assert.equal(model.estimate(30,3000,3000),30);assert.ok(Math.abs(model.estimate(30,3000,3000+m)-26.5)<1e-8);assert.ok(Math.abs(model.estimate(30,3000,3000-m)-33.5)<1e-8);assert.equal(model.estimate(null,3000,3000),null);assert.equal(model.estimate(30,NaN,3000),null);
});
test('forecast anchor refuses stale, missing elevation, wrong units, expired periods and future issue dates',()=>{
 const now=Date.parse('2026-11-27T16:00:00Z'),fresh=()=>({forecast:{properties:{updateTime:new Date(now-3600000).toISOString(),elevation:{value:3000,unitCode:'wmoUnit:m'},periods:[{name:'Today',startTime:new Date(now-1000).toISOString(),endTime:new Date(now+3600000).toISOString(),temperature:20,temperatureUnit:'F'}]}}});
 assert.equal(model.anchor(fresh(),now).elevationM,3000);
 let d=fresh();d.forecast.properties.updateTime=new Date(now-90000000).toISOString();assert.equal(model.anchor(d,now),null);
 d=fresh();d.forecast.properties.elevation=null;assert.equal(model.anchor(d,now),null);
 d=fresh();d.forecast.properties.elevation.unitCode='wmoUnit:ft';assert.equal(model.anchor(d,now),null);
 d=fresh();d.forecast.properties.periods[0].endTime=new Date(now-1).toISOString();assert.equal(model.anchor(d,now),null);
 d=fresh();d.forecast.properties.updateTime=new Date(now+3600000).toISOString();assert.equal(model.anchor(d,now),null);
});
test('USGS grid has plausible terrain with masked outside readings and a valid summit',()=>{
 const g=JSON.parse(fs.readFileSync('public/data/mammoth-elevation.json','utf8'));assert.equal(g.source,'USGS 3DEP');assert.equal(g.elevationsM.length,g.width*g.height);assert.equal(g.mask.length,g.elevationsM.length);assert.ok(Math.max(...g.elevationsM)>3350);assert.ok(g.elevationsM.every(x=>x>2300&&x<3450));assert.equal(model.sample(g,-120,37),null);assert.equal(model.sample(g,NaN,37),null);assert.ok(g.mask.some(x=>x===0));assert.ok(g.mask.some(x=>x===255));const peak=model.sample(g,-119.032,37.631);assert.ok(peak>3200);assert.ok(model.color(15,10,30).every(x=>x>=0&&x<=255));
});
test('temperature feature follows resort elevation configuration and both renderers notify its controller',()=>{
 const s=fs.readFileSync('public/trail-map.js','utf8');assert.match(s,/resort.map.elevationData\|\|resort.id==='ikon-ca-mammoth-mountain'/);assert.match(s,/weatherLayer\?\.ready\(map,null\)/);assert.match(s,/weatherLayer\?\.ready\(null,\{svg,group,project,info\}\)/);assert.match(s,/weatherLayer\?\.destroy\(\)/);
});

test('Willamette terrain, elevation grid and labels describe its own mountain',()=>{
 const directory=JSON.parse(fs.readFileSync('public/resorts.json')),r=directory.resorts.find(r=>r.id==='custom-or-willamette-pass'),g=JSON.parse(fs.readFileSync('public/'+r.map.elevationData.replace('./',''))),geo=JSON.parse(fs.readFileSync('public/'+r.map.data.replace('./','')));
 assert.equal(r.terrain.runs,geo.features.filter(f=>f.properties.kind==='trail').length);assert.equal(r.terrain.lifts,6);assert.equal(geo.features.length,r.terrain.runs+r.terrain.lifts);
 assert.equal(model.terrainPath(r),r.map.elevationData);assert.equal(g.source,'USGS 3DEP');assert.equal(g.elevationsM.length,g.width*g.height);assert.equal(g.mask.length,g.elevationsM.length);
 const bands=Array.from(model.elevationBands(g));assert.ok(bands[0]>=5000&&bands[2]<7000);assert.ok(bands[2]>6500);assert.ok(g.mask.some(v=>v===0));assert.ok(g.mask.some(v=>v===255));
 for(const f of geo.features)for(const [x,y]of f.geometry.coordinates){assert.ok(x>=g.bounds[0]&&x<=g.bounds[2]&&y>=g.bounds[1]&&y<=g.bounds[3]);}
 assert.ok(model.sample(g,-122.0347,43.601)>=1500);assert.equal(model.sample(g,-119.032,37.631),null);
 assert.ok(model.estimate(30,1550,2030)<30);
});
test('terrain cache is isolated by grid URL and shares only identical requests',async()=>{
 const calls=[],w={};vm.runInNewContext(fs.readFileSync('public/temperature-layer.js','utf8'),{window:w,AbortSignal,fetch:async url=>{calls.push(url);return {ok:true,json:async()=>({url})}}});
 const a=w.SnowlineTemperature;const [first,second,other]=await Promise.all([a.loadTerrain('mammoth.json'),a.loadTerrain('mammoth.json'),a.loadTerrain('willamette.json')]);assert.equal(first,second);assert.notEqual(first,other);assert.deepEqual(calls,['mammoth.json','willamette.json']);
});
test('Willamette road fallback uses the official OR 58 pass page without claiming live ingestion',()=>{
 const config=JSON.parse(fs.readFileSync('config/resort-services.json')),w={RESORT_SERVICES:config,SNOWLINE_API_BASE:''};vm.runInNewContext(fs.readFileSync('public/static-services.js','utf8'),{window:w,location:{hostname:'example.github.io'},URL,AbortSignal});
 const roads=w.SnowlineStatic.roads('custom-or-willamette-pass');assert.equal(roads.live,false);assert.equal(roads.routes.length,0);assert.equal(roads.sourceUrl,'https://tripcheck.com/Pages/Mountain-Passes/willamette-pass');assert.match(roads.coverage,/OR 58/);
});
