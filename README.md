# PowerRun

**The first open-source runtime engine for portable power stations.**

How long will a power station *actually* run a CPAP, fridge, furnace blower or sump pump — with real surge and efficiency maths, not marketing numbers?

```js
const { verdict, getDevice, getStation } = require('powerrun');

verdict(getStation('c1000-gen2'), getDevice('cpap-heated'));
// { canRun: true, runtimeHours: 15.8, nights8h: 2,
//   reason: 'Runs a full 8h night, with 15.8h total.' }

verdict(getStation('river-3'), getDevice('cpap-heated'));
// { canRun: true, runtimeHours: 3.8, nights8h: 0.5,
//   reason: 'Fails a full 8h night — only 3.8h.' }
```

## Why this exists

Every "how long will it run?" calculator online is a closed widget on one site, with hidden numbers. PowerRun is the opposite:

- **Open data:** every device and station is a JSON file you can inspect, correct, and extend — `data/devices.json`, `data/stations.json`
- **Honest maths:** usable Wh = capacity × 1.0 depth-of-discharge × 0.85 inverter efficiency (depth-of-discharge is an option you can lower to reserve capacity). Surge is checked first — a station can have plenty of Wh and still trip on startup.
- **Verified where it matters:** CPAP figures come from [Watt & Hour's published CPAP research](https://wattandhour.com/cpap-battery-backup/). Where a figure is *not* settled (e.g. sump-pump running watts vary by model), the data says so instead of pretending.
- **Zero dependencies, embeddable anywhere:** a website, a CLI, a home-assistant automation, an RV app.

## Install / use

```bash
npm install powerrun
# or copy src/index.js + data/ — no build step, no dependencies
```

```js
const { runtimeHours, smallestStationFor, getDevice, getStation } = require('powerrun');

runtimeHours(getStation('f3800'), getDevice('furnace-blower-psc'));
// ~6.5h at 500W

smallestStationFor(getDevice('cpap-heated'), 8);
// -> C1000 Gen 2, the smallest station that survives a full heated night
```

See `examples/demo.js` for a full worked example, and `examples/widget.html` for an embeddable calculator you can drop on any site.

## Data — help us make it better

This is the part that needs you. The engine is 50 lines. The *value* is the data:

- Add a device you own, with a photo of its label / manual as source
- Add a station, with a link to its official spec sheet
- Correct a wattage, with a source — corrections are welcome, guesses are not

Every device needs: `runningW`, `surgeW`, and a `notes`/`source` explaining where the number came from. No source, no merge.

## Real measured runtimes — RealRun

PowerRun calculates what a station *should* run. [RealRun](https://github.com/zazikhan/realrun) records what it *did* run — real runtimes measured by owners, one file per test. Add your run there (one file, 5 minutes, no code) and join the leaderboard.

## Contributing

Read `CONTRIBUTING.md`. Good first issues are labelled `good first issue` — adding one device or one station is a perfect first PR.

## License

MIT. Use it in commercial products, just keep the licence notice.
