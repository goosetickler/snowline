import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
test('shared snapshot, original timestamps and offline fallback',async()=>{
 const source=fs.readFileSync('public/report.js','utf8'),loader=source.slice(0,source.indexOf('(()=>{\nconst configs='));
 const raw=JSON.parse(fs.readFileSync('public/data/daily-resort-report.json'));
 const values=new Map();let calls=0,offline=false;
 const scope={window:{},Date,AbortSignal,localStorage:{getItem:k=>values.get(k)||null,setItem:(k,v)=>values.set(k,v)},fetch:async()=>{calls++;if(offline)throw Error('offline');return {ok:true,json:async()=>raw}}};
 vm.runInNewContext(loader,scope);
 const daily=scope.window.SnowlineDaily,[a,b]=await Promise.all([daily.load(),daily.load()]);
 assert.equal(calls,1);assert.equal(a,b);assert.equal(a.reports.length,raw.resorts.length);
 assert.equal(a.reports[0].updatedAt,raw.resorts[0].report?.updatedAt||raw.resorts[0].updatedAt);
 offline=true;assert.equal((await daily.load(true)).downloadFailed,true);
 assert.throws(()=>daily.normalize({resorts:[],auditedAt:'bad'}));
});
test('snapshot operating status expires',()=>{
 const scope={Date};vm.runInNewContext(fs.readFileSync('public/resort-status.js','utf8'),scope);
 const checkedAt='2026-12-01T14:30:00Z',report={snapshotStatus:{state:'open',label:'Season open',checkedAt},updatedAt:checkedAt};
 assert.equal(scope.SnowlineStatus.resolve({report:{}},report,Date.parse(checkedAt)+1000).state,'open');
 assert.equal(scope.SnowlineStatus.resolve({report:{}},report,Date.parse(checkedAt)+2*86400000).state,'unknown');
});
test('frontend syntax and no automatic API collection',()=>{
 for(const path of ['public/report.js','public/today.js','public/resort-status.js'])new vm.Script(fs.readFileSync(path,'utf8'));
 for(const path of ['public/report.js','public/today.js'])assert.ok(!fs.readFileSync(path,'utf8').includes("fetch('./api/reports"));
});

test('full reports retain update text, status validity and camera catalogs',()=>{
 const source=fs.readFileSync('public/report.js','utf8'),loader=source.slice(0,source.indexOf('(()=>{\nconst configs='));
 const scope={window:{},Date,AbortSignal,localStorage:{getItem:()=>null}};vm.runInNewContext(loader,scope);
 const date=new Date().toISOString(),report={resortId:'mountain',updatedAt:date,reportMessage:'Lifts open at 9 AM.',statusValidUntil:date};
 const data=scope.window.SnowlineDaily.normalize({auditedAt:date,resorts:[{id:'mountain',report,cameraCatalog:{checkedAt:date,cameras:[{provider:'youtube',id:'abcdefghijk'}]}}]});
 assert.equal(data.reports[0].reportMessage,report.reportMessage);
 assert.equal(data.reports[0].statusValidUntil,date);
 assert.equal(data.cameras.mountain.cameras[0].id,'abcdefghijk');
});
