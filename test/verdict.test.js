const { test } = require("node:test");
const assert = require("node:assert/strict");

const { verdict, getDevice, getStation } = require("../src");

test("F3800 runs a 500W furnace blower for 6.5 hours", () => {
  const station = getStation("f3800");
  const device = getDevice("furnace-blower-psc");

  const result = verdict(station, device);

  assert.equal(result.canRun, true);
  assert.equal(result.runtimeHours, 6.5);
});
