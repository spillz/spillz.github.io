# Mount Stimson and Mount Rainier

Both mountains use real USGS elevation data at 1:1 horizontal and vertical scale, with quarter-metre stored height precision. The map's snow classification and fictional checkpoints/finish zones are game design, not a ski itinerary or current avalanche/glacier information. No surface averaging, corridor grading or source height changes are introduced for these runs.

## Mount Stimson (58/59)

The [GNIS summit](https://edits.nationalmap.gov/apps/gaz-domestic/public/gaz-record/777217) is in Glacier National Park, Montana (48.514171 N, 113.610361 W). The [Fifty project's Stimson account](https://skithefifty.com/mount-stimson) describes the southwest face and approximately 4,000 vertical feet. The game explores the actual southwest face, using a high snowy shoulder below the rocky summit rather than pretending an unverified ski start on summit rock. The long timed route uses four 85m checkpoint zones through the gully system to the south basin. The open map has two actual launch elevations, two destinations, three verified pairs; the lower shoulder to south basin is withheld because a viable input-only pilot was not demonstrated.

Source: USGS 3DEP Montana Statewide Phase 3 (2021 B21) native 1m lidar `USGS_1M_12_x30y538_MT_Statewide_Phase3_2021_B21.tif`. The 1001 × 1101 fine grid samples exact aligned native posts every 5m (EPSG:26912/NAVD88). The 321 × 321 100m regional grid is reprojected from the USGS seamless 1/3 arc-second n49w114 DEM. No source holes occur in fine bounds. Actual [NLCD 2021](https://www.mrlc.gov/data) classes 41–43 in the projected crop yield 153 woodland polygons; generated tree positions are not surveyed individual trees. Tree elevation ceiling 2320m.

## Mount Rainier – Emmons Glacier (60/61)

Reference: [USGS Mount Rainier](https://www.usgs.gov/volcanoes/mount-rainier/) and [NPS Emmons–Winthrop route brief](https://www.nps.gov/mora/planyourvisit/upload/Emmons-Winthrop-Routebrief-2017_FINAL.pdf). The game starts on the upper Emmons shoulder (~4228m), not the crater summit, and descends the northeast glacier to a lower basin (~2756m), beside the Emmons–Winthrop corridor. Five 85m checkpoint zones guide a friction-aware line around native icefall relief. The open variant offers a second start (~3898m) and intermediate finish (~3128m); these are alternative run lengths on the same broad glacier, not wholly separate descents. Neither is a current crevasse-free route claim.

Source: USGS [Rainier lidar data series 549](https://pubs.usgs.gov/ds/549/), 2007–08 lidar-derived National Elevation Dataset 1/9 arc-second rasters in the USGS 3DEP ImageServer catalog [8857](https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer/8857?f=json) and [10777](https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer/10777?f=json). The 1181 × 1041 fine grid is projected to 5m (EPSG:26910/NAVD88) using bilinear interpolation with locked raster IDs. The 100m regional grid is a 321 × 321 USGS 3DEP export. Glacial crevasses/serac shapes are from the historical source terrain; real glaciers change. No artificial crevasse system is added. Upper glacier is treeless.

## Reproduction and testing

The maps are lazily loaded from `src/geo-stimson-data.js` and `src/geo-rainier-data.js`; each pair shares one source grid. Public-domain USGS and MRLC data, no OSM data. Run `python scripts/prepare-stimson-rainier-dem.py --cache <working-directory>` using numpy, rasterio, pyproj, requests and Pillow. The script pins all four quantized grids, NLCD source TIFF and Rainier export TIFF hashes and records the source URLs in the generated modules. Cache data is disposable, generated modules remain in `src/`. The regression fixtures are input-controller target lines established by native terrain search and subsequent actual gameplay trials, not a route source or a guarantee of actual skiing. All selectable combinations are covered by `tests/stimson-rainier.test.js`.

| Timed course | Actual pilot distance | Descended (30m profile) | Climbed | Longest shallow/uphill | Time |
|---|---:|---:|---:|---:|---:|
| Stimson southwest face | 2.475km | 1272m | 14m | 60m / 12.2s | 302.23s |
| Rainier Emmons glacier | 3.118km | 1460m | 9m | 30m / 5.9s | 359.91s |

These are cautious scripted control runs, not human records; the simulation includes rock collisions, terrain contacts, braking and natural flight. Stimson maximum flight height 4.88m, Emmons 2.48m. No terrain shape is altered for the pilots.
