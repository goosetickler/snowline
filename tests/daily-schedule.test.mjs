import test from 'node:test';import assert from 'node:assert/strict';
import {shouldCollect} from '../scripts/daily-schedule.mjs';
test('exactly one UTC trigger collects at 6:30 Pacific in winter and summer',()=>{
 for(const [date,expected] of [['2026-12-01T14:30:00Z','30 14 * * *'],['2027-06-01T13:30:00Z','30 13 * * *']]){
  const matches=['30 13 * * *','30 14 * * *'].filter(s=>shouldCollect('schedule',s,new Date(date)));
  assert.deepEqual(matches,[expected]);
 }
 assert.equal(shouldCollect('workflow_dispatch',null),true);
 assert.equal(shouldCollect('push',null),false);
});
