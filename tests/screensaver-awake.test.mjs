import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
function harness(request){
 const scope={window:{}};vm.runInNewContext(fs.readFileSync('public/screensaver.js','utf8'),scope);
 const events=new Map(),doc={hidden:false,addEventListener:(name,fn)=>events.set(name,fn),removeEventListener:name=>events.delete(name)};
 return {awake:scope.window.SnowlineScreensaver.createScreenAwake(doc,{wakeLock:{request}}),doc,events};
}
function sentinel(){const events=new Map();return {released:false,addEventListener:(name,fn)=>events.set(name,fn),async release(){this.released=true;events.get('release')?.()}}}
test('screensaver wake lock reacquires on return and releases on close',async()=>{
 let calls=0,current;const {awake,doc,events}=harness(async kind=>{assert.equal(kind,'screen');calls++;return current=sentinel()});
 await awake.start();await awake.start();assert.equal(calls,1);
 doc.hidden=true;await current.release();doc.hidden=false;events.get('visibilitychange')();await awake.start();assert.equal(calls,2);
 await awake.stop();assert.equal(current.released,true);assert.equal(events.size,0);
});
test('closing during a pending wake request releases the late result',async()=>{
 let resolve;const lock=sentinel(),{awake}=harness(()=>new Promise(r=>resolve=r));
 const task=awake.start();await Promise.resolve();await awake.stop();resolve(lock);await task;assert.equal(lock.released,true);
});
test('browser refusal does not break the screensaver and a later start can retry',async()=>{
 let calls=0;const {awake}=harness(()=>{calls++;throw Error('Not allowed')});
 await awake.start();await awake.stop();await awake.start();assert.equal(calls,2);await awake.stop();
});
