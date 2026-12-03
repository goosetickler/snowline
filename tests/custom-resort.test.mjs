import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
test('custom independent resort appears in Oregon and Independent without changing pass membership',()=>{
 const r=JSON.parse(fs.readFileSync('public/resorts.json')).resorts.find(r=>r.id==='custom-or-willamette-pass'),services=JSON.parse(fs.readFileSync('config/resort-services.json')).resorts,ctx={window:{},URL};
 vm.runInNewContext(fs.readFileSync('public/resort-ui.js','utf8'),ctx);const ui=ctx.window.SnowlineUI;
 assert.equal(ui.supported(r,services),true);assert.equal(ui.eligible({...r,custom:false}),false);
 assert.equal(ui.regionOptions([r],services,'Independent')[0].value,'OR');assert.equal(ui.regionOptions([r],services,'Ikon').length,0);assert.equal(ui.regionOptions([r],services,'Epic').length,0);
 assert.equal(services[r.id].cameras.cameras.length,2);
});
test('MCP report preserves distinct source dates and real zeroes',()=>{
 const ctx={};vm.runInNewContext(fs.readFileSync('worker/report-adapters.js','utf8')+';globalThis.factory=createExtendedReportProviders',ctx);
 const p=ctx.factory({text:s=>s.replace(/<[^>]+>/g,' ').replace(/\\s+/g,' ').trim(),numeric:v=>v==null||v===''?null:Number(v)})._parsers.parseMcp;
 const snow={conditions_table_updated:'November 30, 2026 5:06 am',lifts_trails_page_updated:'November 10, 2026 8:51 am',conditions_table:{table:[{field_type:'24 Hour',value:'0”'},{field_type:'Base',value:'0”'},{field_type:'Lifts Open',value:'0/6'},{field_type:'Trails Open',value:'0/30'}]}};
 const r=p({snow,report:'Willamette Pass is currently closed.'},{timeZone:'America/Los_Angeles',sourceUrl:'https://www.willamettepass.ski/'},'2026-12-03T02:00:00Z');
 assert.equal(r.newSnow24In,0);assert.equal(r.liftsOpen,0);assert.equal(r.liftsTotal,6);assert.equal(r.updatedAt,'2026-11-30T13:06:00.000Z');assert.equal(r.liftsUpdatedAt,'2026-11-10T16:51:00.000Z');assert.equal(r.statusUpdatedAt,'2026-12-03T02:00:00Z');
 assert.throws(()=>p({snow:{...snow,conditions_table_updated:null}},{},'2026-12-03T02:00:00Z'),/timestamp/);
});
