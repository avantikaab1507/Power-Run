// PowerRun — open-source runtime engine for portable power stations
// No dependencies. Pure maths, verified device data in ../data/
//
// Runtime formula used across Watt & Hour research:
//   usableWh = capacityWh * depthOfDischarge (default 1.0) * inverterEfficiency (0.85)
//   runtimeHours = usableWh / loadWatts
//   A device can run only if its surge watts <= station surge watts.

const devices = require('../data/devices.json');
const stations = require('../data/stations.json');

const DEFAULTS = { depthOfDischarge: 1.0, inverterEfficiency: 0.85 };
// Note: 0.85 alone matches Watt & Hour published maths:
// 1,024Wh * 0.85 / 55W = 15.8h heated CPAP. DoD is kept as an option
// for lithium chemistries where you want to reserve capacity, default 1.0.

function usableWh(station, opts = {}) {
  const dod = opts.depthOfDischarge ?? DEFAULTS.depthOfDischarge;
  const eff = opts.inverterEfficiency ?? DEFAULTS.inverterEfficiency;
  return station.capacityWh * dod * eff;
}

function canRun(station, device) {
  // Surge is the killer: a station can have plenty of Wh and still fail on startup.
  return device.surgeW <= station.surgeW;
}

function runtimeHours(station, device, opts = {}) {
  if (!canRun(station, device)) return 0;
  return usableWh(station, opts) / device.runningW;
}

function nights(station, device, hoursPerNight = 8, opts = {}) {
  return runtimeHours(station, device, opts) / hoursPerNight;
}

function verdict(station, device, opts = {}) {
  if (!canRun(station, device)) {
    return {
      canRun: false,
      runtimeHours: 0,
      reason: `${station.name} surge ${station.surgeW}W is below ${device.name} surge ${device.surgeW}W — it will trip on startup.`
    };
  }
  const hours = runtimeHours(station, device, opts);
  return {
    canRun: true,
    runtimeHours: Math.round(hours * 10) / 10,
    nights8h: Math.round((hours / 8) * 10) / 10,
    reason: hours >= 8
      ? `Runs a full 8h night, with ${Math.round(hours * 10) / 10}h total.`
      : `Fails a full 8h night — only ${Math.round(hours * 10) / 10}h.`
  };
}

// Find the smallest station that can run a device for a target time.
function smallestStationFor(device, targetHours = 8, opts = {}) {
  return stations
    .map((s) => ({ station: s, ...verdict(s, device, opts) }))
    .filter((r) => r.canRun && r.runtimeHours >= targetHours)
    .sort((a, b) => a.station.capacityWh - b.station.capacityWh)[0] || null;
}

function getDevice(id) { return devices.find((d) => d.id === id); }
function getStation(id) { return stations.find((s) => s.id === id); }

module.exports = {
  devices, stations, usableWh, canRun, runtimeHours, nights, verdict,
  smallestStationFor, getDevice, getStation, DEFAULTS
};
