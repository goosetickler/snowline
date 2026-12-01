import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
class El{constructor(){this.dataset={};this.children=[];this.textContent='';this.nextElementSibling={textContent:''}}setAttribute(){}replaceChildren(...v){this.children=v}append(...v){this.children.push(...v)}addEventListener(){}}
test('a daily report crossing 24 hours retains values and explicitly labels yesterday snowfall',()=>{
 const now=Date.now(),date=new Date(now-25*3600000).toISOString(),slot=new El(),feedback=new El(),metrics=Object.fromEntries(['[data-new24]','[data-base-depth]','[data-lifts-open]'].map(k=>[k,new El()]));
 const report={resortId:'mountain',updatedAt:date,fetchedAt:new Date(now-3600000).toISOString(),baseDepthIn:31,newSnow24In:2,liftsOpen:16,liftsTotal:25,newSnowLocation:'Main Lodge'};
 slot.dataset.resortReport='mountain';slot.closest=()=>({querySelector:q=>q==='[data-collection-feedback]'?feedback:metrics[q]||null});
 const scope={window:{RESORT_SERVICES:{resorts:{mountain:{name:'Mountain',report:{sourceUrl:'https://official.example',provider:'mtnpowder'}}}}},localStorage:{getItem:k=>k==='snowline-report-v9-mountain'?JSON.stringify(report):null},document:{querySelectorAll:()=>[slot],createElement:()=>new El()},Date,AbortSignal};
 vm.runInNewContext(fs.readFileSync('public/report.js','utf8'),scope);scope.window.SnowlineReport.render();
 assert.equal(metrics['[data-base-depth]'].textContent,'31″');assert.equal(metrics['[data-new24]'].textContent,'2″');assert.equal(metrics['[data-new24]'].nextElementSibling.textContent,'24h snow · last report');assert.match(feedback.textContent,/Older report/);
});
test('season opening evidence has a bounded last-report state without extending daily closures',()=>{
 const scope={Date};vm.runInNewContext(fs.readFileSync('public/resort-status.js','utf8'),scope);
 const now=Date.now(),date=new Date(now-25*3600000).toISOString(),config={report:{}};
 const report={updatedAt:date,statusUpdatedAt:date,operatingStatus:'Season Open'};
 assert.equal(scope.SnowlineStatus.resolve(config,report,now).label,'Season open · last report');
 assert.equal(scope.SnowlineStatus.resolve(config,{...report,operatingStatus:'Closed'},now).state,'unknown');
 assert.equal(scope.SnowlineStatus.resolve(config,report,now+24*3600000).state,'unknown');
});
