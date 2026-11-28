const { verdict, smallestStationFor, getDevice, getStation, stations } = require('../src');

console.log('PowerRun demo — CPAP heated (55W)');
for (const s of stations) {
  console.log(s.name, '->', verdict(s, getDevice('cpap-heated')));
}
console.log('\nSmallest station for a full heated CPAP night:');
console.log(smallestStationFor(getDevice('cpap-heated'), 8));
console.log('\nFurnace blower (500W, 2000W surge) on F3800:');
console.log(verdict(getStation('f3800'), getDevice('furnace-blower-psc')));
