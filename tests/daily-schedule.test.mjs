import test from 'node:test';import assert from 'node:assert/strict';
import {shouldCollect} from '../scripts/daily-schedule.mjs';
test('exactly one UTC trigger collects at 7:00 Pacific in winter and summer',()=>{
 for(const [date,expected] of [['2026-12-01T15:00:00Z','0 15 * * *'],['2027-06-01T14:00:00Z','0 14 * * *']]){
  const matches=['0 14 * * *','0 15 * * *'].filter(s=>shouldCollect('schedule',s,new Date(date)));
  assert.deepEqual(matches,[expected]);
 }
 assert.equal(shouldCollect('workflow_dispatch',null),true);
 assert.equal(shouldCollect('push',null),false);
});
