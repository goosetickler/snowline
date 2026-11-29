import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const context=vm.createContext({window:{},Intl,Date,Map,Math});
vm.runInContext(fs.readFileSync('public/weather.js','utf8'),context);
const forecast=name=>({period:{textForecastName:{en:name}},temperatures:{temperature:[]}});
const feature=(name,coords)=>({geometry:{type:'Point',coordinates:coords},properties:{name:{en:name},forecastGroup:{forecasts:[forecast('Today')]}}});
test('ECCC nearest selection excludes distant and empty community forecasts',()=>{
 const result=context.ecccNearest([feature('Far',[-115,51]),feature('Whistler',[-122.96,50.12]),{geometry:{type:'Point',coordinates:[-122.9,50.1]},properties:{}}],[50.1,-122.9]);
 assert.equal(result.feature.properties.name.en,'Whistler');assert.ok(result.distanceKm<10);
 assert.equal(context.ecccNearest([feature('Far',[-115,51])],[50.1,-122.9]),null);
});
test('ECCC community period grouping preserves tonight and day/night pairs without fabricated interval times',()=>{
 const days=context.ecccDays({forecastGroup:{forecasts:['Tonight','Saturday','Saturday night','Sunday','Sunday night','Monday','Monday night','Tuesday','Tuesday night','Wednesday'].map(forecast)}});
 assert.equal(days.length,5);assert.equal(days[0].key,'Today');assert.equal(days[0].day,null);assert.equal(days[0].night.period.textForecastName.en,'Tonight');assert.equal(days[1].day.period.textForecastName.en,'Saturday');assert.equal(days[1].night.period.textForecastName.en,'Saturday night');
});
