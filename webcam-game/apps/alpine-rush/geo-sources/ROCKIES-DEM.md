# Canadian Rockies: Mount Robson and Mount Andromeda

These are fictional downhill game routes on actual geographic terrain, not recorded or recommended ski itineraries. All elevations are native geographic relief (vertical scale 1); no racing corridor, synthetic grade correction or smoothing is applied. The timed routes require broad ordered checkpoint discs, while freeride has no required checkpoints.

## Mount Robson – actual one-metre LiDAR

- [Hakai Institute / Hakai Geospatial Airborne Coastal Observatory, Mount Robson Aerial Photo and LiDAR Survey](https://doi.org/10.21966/w9n0-kn30), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The [Hakai STAC catalogue](https://public-aco-data.s3.amazonaws.com/stac/4028_MtRobsonPark/catalog.json) lists 2020–2024 acquisitions. We use the [2024-09-05 DEM 1 m COG](https://public-aco-data.s3.amazonaws.com/data/4028_MtRobsonPark/24_4028_01/24_4028_01_MtRobsonPark_DEM_1m_WGS84_UTM11_Ellips_cog.tif), WGS84 UTM 11N (EPSG:32611), ellipsoid heights.
- Original source window, column 15140,row 10734,width4740,height4245: SHA-256 a2b11aedea1d127adbbb14d965bb0493cd9c05a130c21d59950bd9ff04c57ffc of native extracted Float32 row-major little-endian data. Every sample needed for our game raster was valid, including the actual summit and glacial faces. The source is resampled onto a 921×821 5 m local metric game grid; actual data detail is retained, with no terrain sculpting.
- Hakai ellipsoid source is aligned to Copernicus orthometric neighbourhood using median difference −12.863964 m over 641 common low-gradient terrain samples. This constant offset preserves all native relative heights and is not claimed as an authoritative vertical datum transformation. The outer source feather joins the same geographic regional 180 m Copernicus grid. Sampled summit crest ~3952 m, surveyed 3959 m. North face, rocky upper cliffs and actual icefall geometry are rendered, but a true summit game launch is deliberately not offered: input-only trials on native high-resolution slopes exposed fatal rock/landing sections.
- Timed route: upper northeast snowy ledge (3278.5 m) to East Robson glacier basin (2482.75 m), five ordered checkpoints. Freeride also offers the separate northeast snow bench (3195 m) and north glacier basin (2545 m). Both input modes complete every enabled selection. Actual timed pilot profile (sampled every 30 m): 1792 m horizontal travel, 776 m measured downhill, zero ascent and zero near-flat interval. Reference: [Alpine Club of Canada, skiing in the Robson Pass area](https://alpineclubofcanada.ca/skiingintherobsonpassarea/).
- The 2024 LiDAR made many real narrow cliffs and glacial cuts visible which the 30 m fallback missed. No extra procedural crevasses or cornices are masquerading as surveyed data.

## Mount Andromeda – actual Copernicus DSM

The Canadian CCMEO STAC listed 1 m and 2 m mosaic tiles intersecting both mountains, but direct native sample windows at both summits returned zero valid cells. For Andromeda use Copernicus actual 1 arc-second latitude × 1.5 arc-second longitude native DSM (roughly 28 ×31 m), resampled to the 30 m game raster, 180 m regional. Four source COGs and whole-file SHA-256 fingerprints are pinned in the generated data module. See [Copernicus public AWS dataset](https://registry.opendata.aws/copernicus-dem/).

- Local summit reference 52.178015°N, −117.231461°E; sampled northeast crest at (30,30) 3419 m, surveyed 3450 m. Actual summit launch and upper northwest snow shoulder (3227 m), finish Athabasca glacier approach (2179 m) or northwest glacier basin (2162 m). The timed summit-to-glacier route has four broad ordered checkpoint zones along the west/northwest face, not a traced Skyladder historical route; see [Canadian Alpine Guides, Mt Andromeda](https://www.cdnalpine.com/mountaineering/mt-andromeda/).
- Verified actual timed pilot profile: 2011 m horizontal travel, 1215 m measured descent, zero ascent/zero shallow interval, in both control modes. Every enabled freeride combination is verified. No additional artificial snow lips were accepted because sampled headwall candidates did not pass safe actual takeoff/landing tests.

## Reproduction

From the Alpine Rush app directory, with Python, NumPy, Pillow and requests installed, and additionally rasterio and pyproj for the Robson LiDAR extraction:

```sh
python scripts/prepare-rockies-dem.py andromeda
python scripts/prepare-rockies-dem.py robson --output robson-coarse.tmp.js
python scripts/prepare-robson-hakai.py --base robson-coarse.tmp.js --output src/geo-robson-data.js
node --test tests/robson.test.js tests/andromeda.test.js
```

Use a local temporary path for the intermediate coarse base instead of retaining it in source. The Hakai extractor retrieves only the geographically relevant COG window via HTTP range requests and caches that native array. The pinned raw raster, coordinate projection and source data remain shared by timed and free variants.

Copernicus attribution for regional context and Andromeda: produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved. The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of Copernicus WorldDEM-30. [License](https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf).
