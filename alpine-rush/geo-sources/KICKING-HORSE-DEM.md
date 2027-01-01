# Kicking Horse – Ozone

Actual Ozone terrain at Kicking Horse Mountain Resort, Golden, BC. The [Freeride World Tour venue](https://www.freerideworldtour.com/events/2025-kicking-horse-golden-bc-pro/) describes a 2504m starting elevation, 324m vertical drop and maximum gradient of 44 degrees. [Resort reference](https://kickinghorseresort.com/blog/largest-terrain-expansion-canada-open-public/) establishes the Ozone Ridge/Whitewall geography. The game uses a fictional timed open line through three broad checkpoint disks and a separate path-free freeride variant; it does not simulate the FWT judging system or claim an exact athlete run.

## Source

Natural Resources Canada's [CanElevation HRDEM](https://open.canada.ca/data/en/dataset/0fe65119-e96e-4a57-8bfe-9d9245fba06b), Open Government Licence – Canada. Actual native 1m DTM mosaic `3_4-mosaic-1m-dtm.tif`, EPSG:3979, precise native pixel centres (no fabricated height features). Verified 1351×1201 pixel crop is completely valid; exact decimated 676×601 2m game samples maintain local terrain relief. Regional 120m grid from MRDEM-30 bare-earth DTM. MRDEM includes Copernicus WorldDEM-30 © DLR e.V. 2010–2014 and Airbus Defence and Space 2014–2018, provided by the EU and ESA; rights reserved. Source URLs, original bounded native crop SHA256 and window coordinates are pinned in `scripts/prepare-canadian-bc-dem.py` and the generated data module. HRDEM coverage drops out west of the actual ski area, so playable boundaries stay inside the valid measured terrain with a native buffer. Actual geographic E-N datum is EPSG3979 origin E−1498665.5 N515967.5.

OpenStreetMap © contributors, [ODbL](https://www.openstreetmap.org/copyright). Pinned source `scripts/kicking-horse-osm.osm.gz` includes Ozone node 13604367342 (51.2837372°N, 117.1006312°W), Middle Ridge area 870955526, Feuz Bowl 870955525 and Rudi's Bowl 870955527, plus actual woodland polygons used for source-grounded trees. The Ozone face is on the mountain's northeastern aspect; local projected coordinates are not literal compass bearings.

Reproduce (Python with rasterio, pyproj, numpy):

```powershell
python apps/alpine-rush/scripts/prepare-canadian-bc-dem.py --region kicking-horse --cache <cache>
```

Reads only hash-verified bounded source raster windows, not the entire continental COG. The region data is shared between timed and free variants and lazy-loaded (~1.26MB uncompressed).

## Game sites and validation

Timed course: Ozone Crest snowy launch 2502m, Ozone basin 2180m, three broad checkpoints across the upper/middle/lower face. The successful actual line covers approximately 586m, dropping 304m before crossing the finish disk (actual 321m source elevation difference from launch to disk centre). Open starts include Ozone Crest, North shoulder (2433m), and Middle Ridge crest (2490m); choose Ozone basin or North apron (2164m). All six free pairings plus the timed course pass both control modes. The native Middle Ridge to Ozone basin pilot achieves 11m peak flight height and over four cumulative seconds airborne, with no uphill or flat stretch. No artificial ramp was needed. Regression fixtures use the actual game steering/braking inputs and normal Start/countdown. See `tests/canadian-bc-geo.test.js` and `tests/kicking-horse-pilot-lines.json`. Game routes are not real-world ski safety or navigation advice.
