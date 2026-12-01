import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const context={};vm.runInNewContext(fs.readFileSync('worker/report-adapters.js','utf8')+';globalThis.parsers=createExtendedReportProviders({text:x=>String(x).replace(/<[^>]+>/g," ").replace(/\\s+/g," ").trim(),numeric:x=>x==null?null:Number(x)})._parsers',context);const p=context.parsers;
const config=JSON.parse(fs.readFileSync('config/resort-services.json')).resorts;
test('Snowbird official daily report separates scheduled lifts from wind-delayed lifts',()=>{const r=p.parseDorMarkdown(fs.readFileSync('tests/fixtures/utah-reports/snowbird.txt','utf8'),config['ikon-ut-snowbird'].report);assert.equal(r.liftsReportValue,3);assert.equal(r.newSnow24In,4);assert.equal(r.baseDepthIn,37);assert.equal(r.updatedAt,'2026-11-28T23:00:00.000Z');assert.equal(r.liftsTotal,null)});
test('named scheduled count rejects unfamiliar names and unrelated or delayed mentions',()=>{const names=['Gadzoom','Wilbere','Chickadee'];assert.equal(p.scheduledNamedLifts('The Gadzoom, Wilbere and Chickadee are scheduled to start spinning at 9 a.m.',names),3);assert.equal(p.scheduledNamedLifts('Gadzoom and Unknown are scheduled to open.',names),null);assert.equal(p.scheduledNamedLifts('Gadzoom and Wilbere are expected to have a delayed opening.',names),null)});
test('Holding dated daily lift summary is preserved as an official report',()=>{const r=p.parseHolding('Lifts Open 4 / 13 November 28, 2026 Snowfall 0” Overnight 0” 24 hours 1” 7 days 21” Base Last Updated: Nov 28, 5:43 AM MT','snowbasin');assert.equal(r.liftsReportValue,4);assert.equal(r.liftsTotal,13)});

test('Snowbird winter schedule confirms skiing independently of uphill closure',()=>{
 const raw='Published Date: 2026-11-30 05:30:00\nWritten Report Information:\nThe Aerial Tram, Little Cloud, Gadzoom, Wilbere and Chickadee are scheduled to start spinning at 9 a.m., conditions permitting.\nAll uphill travel is closed, and early-season conditions exist.\n**Snow Totals:\n24 Hour Total: 0';
 const r=p.parseDorMarkdown(raw,config['ikon-ut-snowbird'].report);assert.equal(r.liftsReportValue,5);assert.equal(r.operatingStatus,'Season Open');assert.equal(r.statusEvidence,'dated-winter-lift-schedule');assert.equal(r.statusUpdatedAt,'2026-11-30T12:30:00.000Z');
 const state={};vm.runInNewContext(fs.readFileSync('public/resort-status.js','utf8'),state);const now=Date.parse(r.updatedAt)+60000;assert.equal(state.SnowlineStatus.resolve({},r,now).state,'open');assert.equal(state.SnowlineStatus.resolve({},r,now+86400000).state,'unknown');assert.equal(state.SnowlineStatus.resolve({},{...r,refreshFailed:true},now).state,'unknown');
 assert.equal(p.parseDorMarkdown(raw.replace('early-season conditions exist','sightseeing is available'),config['ikon-ut-snowbird'].report).operatingStatus,undefined);
 assert.equal(p.parseDorMarkdown(raw.replace('Aerial Tram, Little Cloud, Gadzoom, Wilbere and Chickadee','Unknown'),config['ikon-ut-snowbird'].report).operatingStatus,undefined);
 assert.equal(p.parseDorMarkdown(raw.replace('All uphill travel is closed','Lifts are not operating'),config['ikon-ut-snowbird'].report).operatingStatus,undefined);
});
test('Eldora named chair and winter conditions confirm skiing without inferring from a lift count',()=>{
 const raw='Published Date: 2026-11-30 05:33:07\nWritten Report Information:\nAlpenglow chair will spin at 9:00 AM today, serving top-to-bottom runs. Expect thin, early-season conditions.\n**Snow Totals:\n24 Hour Total: 0';
 const r=p.parseDorMarkdown(raw,config['ikon-co-eldora-mountain-resort'].report);assert.equal(r.liftsReportValue,1);assert.equal(r.operatingStatus,'Season Open');
 const bare=p.parseDorMarkdown(raw.replace('Alpenglow chair will spin at 9:00 AM today','1 lift is operating'),config['ikon-co-eldora-mountain-resort'].report);assert.equal(bare.operatingStatus,undefined);
});
