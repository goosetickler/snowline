import test from 'node:test';import assert from 'node:assert/strict';
import {shouldCollect,collectCameras} from '../scripts/daily-schedule.mjs';
const triggers=[14,15,17,18,21,22].map(h=>'7 '+h+' * * *');
test('three report collections and one camera collection per Pacific day, including DST',()=>{
 for(const [date,hours]of [['2026-12-01T15:00:00Z',[15,18,22]],['2027-06-01T14:00:00Z',[14,17,21]]]){
  const now=new Date(date),expected=hours.map(h=>'7 '+h+' * * *');
  assert.deepEqual(triggers.filter(s=>shouldCollect('schedule',s,now)),expected);
  assert.deepEqual(triggers.filter(s=>collectCameras('schedule',s,now)),[expected[0]]);
 }
 assert.equal(shouldCollect('workflow_dispatch',null),true);
 assert.equal(collectCameras('workflow_dispatch',null),true);
 assert.equal(shouldCollect('push',null),true);
 assert.equal(collectCameras('push',null),true);
 assert.equal(shouldCollect('pull_request',null),false);
});
