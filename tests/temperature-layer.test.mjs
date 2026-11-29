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
test('temperature feature is Mammoth-only and both map renderers notify its controller',()=>{
 const s=fs.readFileSync('public/trail-map.js','utf8');assert.match(s,/resort.id==='ikon-ca-mammoth-mountain'/);assert.match(s,/weatherLayer\?\.ready\(map,null\)/);assert.match(s,/weatherLayer\?\.ready\(null,\{svg,group,project,info\}\)/);assert.match(s,/weatherLayer\?\.destroy\(\)/);
});
