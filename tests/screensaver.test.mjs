import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import fs from 'node:fs';
test('screensaver uses fresh resort observations and avoids stale claims',()=>{const now=Date.now(),data={a:{updatedAt:new Date(now).toISOString(),newSnow24In:3,baseDepthIn:30,liftsOpen:5},b:{updatedAt:new Date(now-90000000).toISOString(),newSnow24In:20,baseDepthIn:100,liftsOpen:10}};const window={};vm.runInNewContext(fs.readFileSync('public/screensaver.js','utf8'),{window,localStorage:{getItem:key=>JSON.stringify(data[key.endsWith('a')?'a':'b'])},Date});const cards=window.SnowlineScreensaver.facts([{id:'a',name:'A',location:'CA',passName:'Ikon',country:'US'},{id:'b',name:'B',location:'UT',passName:'Epic',country:'US'}],now);assert.equal(cards.filter(c=>c.id==='a').length,3);assert.equal(cards.filter(c=>c.id==='b').length,1);assert.equal(cards.find(c=>c.id==='b').value,'UT')});
test('mountain facts include weather, hours and updates and rotate categories and resorts',()=>{const now=Date.now(),stamp=new Date(now).toISOString(),window={};const report={updatedAt:stamp,reportMessage:'New terrain opens today',operatingHours:{checkedAt:stamp,label:'8:30 AM–4 PM'},liftsOpen:0,liftsTotal:10};const weather={fetchedAt:now,forecast:{properties:{updateTime:stamp,periods:[{name:'Today',endTime:new Date(now+3600000).toISOString(),temperature:25,temperatureUnit:'F',shortForecast:'Snow',windSpeed:'10 mph',windDirection:'W'}]}}};vm.runInNewContext(fs.readFileSync('public/screensaver.js','utf8'),{window,localStorage:{getItem:key=>JSON.stringify(key.includes('weather')?weather:report)},Date});const cards=window.SnowlineScreensaver.facts([{id:'a',name:'A',location:'CA'}],now);for(const kind of ['lifts','update','hours','weather','wind'])assert.ok(cards.some(c=>c.kind===kind));assert.equal(cards.find(c=>c.kind==='update').section,'updates');assert.equal(cards.find(c=>c.kind==='lifts').value,'0 of 10 lifts');const last={id:'a',kind:'snow'},other={id:'b',kind:'base'};assert.equal(window.SnowlineScreensaver.chooseFact([last,{id:'a',kind:'base'},{id:'b',kind:'snow'},other],last),other)});

test('missing and invalid snow values are skipped while a reported zero remains valid',()=>{
 const now=Date.now(),window={};let value;
 vm.runInNewContext(fs.readFileSync('public/screensaver.js','utf8'),{window,localStorage:{getItem:key=>key.includes('report')?JSON.stringify({updatedAt:new Date(now).toISOString(),newSnow24In:value,baseDepthIn:null,liftsOpen:null}):null},Date});
 const resorts=[{id:'a',name:'A',location:'CA'}];
 for(value of [null,undefined,'', 'null','0',-1]){
  const cards=window.SnowlineScreensaver.facts(resorts,now);
  assert.ok(!cards.some(c=>c.kind==='snow'));
  assert.equal(cards[0].kind,'resort');
 }
 for(value of [0,2.5]){
  const cards=window.SnowlineScreensaver.facts(resorts,now);
  assert.equal(cards.find(c=>c.kind==='snow').value,value+'″ new snow');
 }
});
