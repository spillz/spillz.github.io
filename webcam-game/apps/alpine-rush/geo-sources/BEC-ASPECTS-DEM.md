# Bec des Rosses: Southwest and Southeast freeride

The north competition face remains its own map. Two additional open ski areas use the actual south and east sides of the same mountain, at natural scale: no mapped piste, checkpoint sequence, sculpted height ribbon or artificial ramp. The two maps load independently and retain separate records. The start and destination labels below describe game sites on the measured mountain; they are not official named ski lines or real-world route guidance.

## Source and reproduction

Federal Office of Topography swisstopo, [swissALTI3D](https://www.swisstopo.admin.ch/en/height-model-swissalti3d), 2024 2-metre tiles; attribution © swisstopo and [terms of use](https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices). The original north-face source manifest `scripts/bec-swisstopo-tiles.json` pins all 49 source tiles by SHA-256. Coordinates use LV95 / EPSG:2056 (LN02 heights); offsets below are east/south metres from the native summit sample at E2589273, N1102279, 3222.5m approximately. All samples remain native 2m pixel centres, quarter-metre encoded, with an actual 20m regional panorama and 120m native buffer beyond the playable rectangle.

Rebuild from cached or downloaded hash-verified source tiles:

```powershell
python apps/alpine-rush/scripts/prepare-freeride-bec-aspects.py --cache <SwissALTI3D-cache>
```

`freeride-bec-southwest-data.js`: 1006 × 1046 source samples. `freeride-bec-southeast-data.js`: 871 × 1196 samples. Each is a separately lazy-loaded ~3.1 MB JS module before HTTP compression.

## Actual geography and tested ski choices

| Aspect | Launch | Source elevation | Finish options |
|---|---|---:|---|
| Southwest | Upper southwest shoulder (−65, 40) | 3159m | Western snow exit (−1250,1000), 2029m |
| Southwest | Southwest rib (−420,300) | 2784m | Western snow exit; Southern bench (−1025,1400), 2251m |
| Southeast | Upper southeast shelf (250,220) | 2921m | South hollow (550,1750), 2386m; Lower eastern basin (850,1900), 2303m |
| Southeast | Eastern flank (450,240) | 2873m | South hollow; Lower eastern basin |

The upper southwest launch to the Southern bench is not selectable: the tested route met impassable rock/landing hazards. The upper southeast summit shoulder was not retained, because the intended first travel direction crosses exposed rock. Both slopes have significant real cliffs and gullies, and all offered start headings have snow beneath the skis and in the first 10m of intended progress. The shared slope/curvature snow-and-rock model is a gameplay interpretation of measured terrain, not an observation of snow cover. No claim is made that these downhill routes are safe in real life.

The navigation test lines are proof of viable controls, not visible or enforced routes: dynamic programming sampled the actual terrain and physical rock field on approximately 18m along-course rows with 9m lateral intervals. Cost includes exposure, adjacent margins, real outcrops, uphill/steep terrain and modest lateral movement; the final traces were tested against actual game physics with steering/braking only, normal Start/countdown, both modes and fixed headings. All 14 selectable start/finish/control combinations complete, with 7.6–16.4s of cumulative natural airtime and no strong exposed-rock travel. See `tests/bec-aspects.test.js` and two `bec-*-pilot-lines.json` fixtures. These paths are not used in the game.
