# Contributing to PowerRun

Thank you — this project only works if the device data is real, sourced, and maintained by many people, not one person.

## The 20-contributor goal

We are building this in the open to become a genuinely useful library. Every merged PR from a different person helps — and every PR must be real work, not padding.

## Good first issues (pick one)

1. **Add one device** — a device you own. Add it to `data/devices.json` with `runningW`, `surgeW`, `notes`, and a `source` (manual, label photo, manufacturer page). Example: chest freezer, well pump, oxygen concentrator, Starlink, laptop.
2. **Add one station** — add it to `data/stations.json` with capacity, surge, and a link to the official spec sheet.
3. **Correct one wattage** — find a device where our number is wrong, and fix it *with a source*. Corrections are the most valuable PRs.
4. **Add a test** — add a case to `test/` for a verdict you checked by hand.
5. **Add a translation** — translate the README example or the widget labels.
6. **Improve the widget** — make `examples/widget.html` prettier or accessible.

## Rules (these protect the project)

- **No guessed numbers.** Every wattage needs a source. "I think it's about 100W" will not be merged.
- **No trivial / duplicate PRs.** One device per PR, done well, beats ten sloppy ones.
- **Surge matters.** If you don't know the surge, say so in `notes` — don't invent it.
- **Keep it zero-dependency.** The core must stay dependency-free so anyone can embed it.

## How to contribute

1. Fork, create a branch: `add-device-chest-freezer`
2. Edit only the files your change needs
3. Run `node examples/demo.js` — it must still pass
4. Open a PR with: what you added, your source, and what you checked

## Code of Conduct

Be kind, be specific, cite sources. Maintainers review in good faith and will tell you clearly if a PR needs a source or a correction.
