import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
test('rider runs on refresh instead of expansion and honors reduced motion',()=>{
 const timers=[],motion={matches:false,addEventListener(){}},doc={hidden:false,addEventListener(){}},math=Object.create(Math);let draw=.2;math.random=()=>draw;
 const c=vm.createContext({window:{},document:doc,Math:math,matchMedia:()=>motion,addEventListener(){},clearTimeout(){},cancelAnimationFrame(){},setTimeout(fn,ms){timers.push({fn,ms});return timers.length}});
 vm.runInContext(fs.readFileSync('public/rider.js','utf8'),c);assert.equal(timers.length,0,'no ambient timers on page load');
 c.window.SnowlineRider.maybeStart({});assert.equal(timers.length,0,'exactly .2 is outside the winning interval');
 draw=.199;c.window.SnowlineRider.maybeStart({});assert.equal(timers.length,0);c.window.SnowlineRider.play({});assert.equal(timers.length,1);assert.equal(timers[0].ms,100);
 motion.matches=true;c.window.SnowlineRider.play({});assert.equal(timers.length,1);
 motion.matches=false;doc.hidden=true;c.window.SnowlineRider.play({});assert.equal(timers.length,1);
});
