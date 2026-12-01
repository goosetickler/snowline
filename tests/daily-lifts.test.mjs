import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import fs from 'node:fs';
const context={};vm.runInNewContext(fs.readFileSync('worker/services.js','utf8')+';globalThis.select=resortServices.dailyLiftSnapshot;globalThis.parse=resortServices.officialLiftCount',context);const select=context.select,zone='America/Los_Angeles';
const report=(open,at,message)=>({liftsOpen:open,liftsTotal:25,liftsUpdatedAt:at,reportMessage:message});
test('official narrative wins over after-hours live count for every resort',()=>{const at='2026-11-28T04:00:00Z';const result=select(null,report(0,at,'19 lifts are expected to spin today, conditions permitting.'),zone,Date.parse(at));assert.equal(result.open,19);assert.equal(result.basis,'official-report');assert.equal(context.parse('10 lifts are scheduled to operate today.',25),10);assert.equal(context.parse('19 lifts are expected to spin today. 18 lifts are expected to spin today.',25),null)});
test('newer official report can lower the count; no daily maximum',()=>{const at='2026-11-27T18:00:00Z';const prior=select(null,report(19,at,'19 lifts are expected to spin today.'),zone,Date.parse(at));const later='2026-11-27T20:00:00Z';assert.equal(select(prior,report(10,later,'10 lifts are expected to spin today.'),zone,Date.parse(later)).open,10)});
test('after-hours live feed retains latest daytime report, not highest, and expires',()=>{const at='2026-11-27T18:00:00Z';let prior=select(null,report(19,at),zone,Date.parse(at));const later='2026-11-27T20:00:00Z';prior=select(prior,report(16,later),zone,Date.parse(later));assert.equal(prior.open,16);const evening='2026-11-28T04:00:00Z';assert.equal(select(prior,report(0,evening),zone,Date.parse(evening)).open,16);assert.equal(select(null,report(0,evening),zone,Date.parse(evening)),null);assert.equal(select(prior,{refreshFailed:true},zone,Date.parse('2026-11-30T04:00:00Z')),null)});
test('named chair lists, delayed evening visits, and explicit season closure retain evidence',()=>{assert.equal(context.parse('Skiers and snowboarders can enjoy Chairs 7 and 9 with access to open terrain.',7),2);const at='2026-11-27T18:00:00Z',evening=Date.parse('2026-11-28T04:00:00Z');assert.equal(select(null,report(10,at),zone,evening).open,10);const closed=select(null,{...report(0,'2026-11-25T18:00:00Z'),liftsSeasonClosed:true},zone,evening);assert.equal(closed.open,0);assert.equal(closed.basis,'season-closed')});
test('Snow Valley named operating lift and carpet list is parsed without counting unrelated numbers',()=>{assert.equal(context.parse('Lifts operating will include Chair 13, MC14 for sports school, and MC16 for both public access and sports school. Open terrain includes 3 features.',8),3);assert.equal(context.parse('Chairs 13, 14 and 16 are closed.',8),null)});
test('scheduled provider counts survive after-hours fetch timestamps',()=>{const at='2026-11-29T04:00:00Z';assert.equal(select(null,{...report(6,at),liftsReportValue:6},zone,Date.parse(at)).open,6)});

test('dated narrative accepts present-tense lift count while keeping conflicting counts unknown',()=>{
 assert.equal(context.parse('14 lifts are open, conditions permitting. 5 chairs are currently on a wind hold.',25),14);
 assert.equal(context.parse('14 lifts are open. 13 lifts are open.',25),null);
 assert.equal(context.parse('14 lifts are not open.',25),null);
 const at='2026-11-29T06:00:00Z',r=select(null,{liftsOpen:1,liftsTotal:null,liftsReportValue:1,liftType:'surface',liftsUpdatedAt:at},'America/Chicago',Date.parse('2026-11-30T03:00:00Z'));assert.equal(r.open,1);assert.equal(r.total,null);assert.equal(r.liftType,'surface');
});

test('Sierra requires dated open winter runs for season status, not lift counts alone',()=>{
 const scope={};vm.runInNewContext(fs.readFileSync('worker/services.js','utf8')+';globalThis.sierra=resortServices.sierraReport',scope);
 const html='24 Hour Snowfall 24 Hour 0″ 0″ Depth 26″ 16″ Lifts Open 5 /14 Runs Open 30 /50 Mon Nov 30, 2026 5:33 AM';
 const r=scope.sierra(html);assert.equal(r.trailsOpen,30);assert.equal(r.operatingStatus,'Season Open');assert.equal(r.statusUpdatedAt,r.updatedAt);assert.equal(scope.sierra(html.replace('Runs Open 30 /50','Runs Open 0 /50')).operatingStatus,undefined);assert.equal(scope.sierra(html.replace('Runs Open 30 /50','')).operatingStatus,undefined);
});
