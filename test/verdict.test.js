const test = require('node:test');
const assert = require('node:assert/strict');
const { verdict, getDevice, getStation } = require('../src');

test('verdict: furnace blower (500W, 2000W surge) on F3800 runs 6.5h', () => {
  // 3,840Wh * 1.0 DoD * 0.85 inverter efficiency / 500W = 6.53h -> 6.5h
  const result = verdict(getStation('f3800'), getDevice('furnace-blower-psc'));
  assert.equal(result.canRun, true);
  assert.equal(result.runtimeHours, 6.5);
  assert.equal(result.nights8h, 0.8);
  assert.equal(result.reason, 'Fails a full 8h night — only 6.5h.');
});
