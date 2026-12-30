# Banff Sunshine: Delirium Dive and Wild West

Both fictional game variants share one real Natural Resources Canada MRDEM-30
terrain grid, 30m detail (181 by 201) and 150m regional context (241 by 241).
Coordinates are local projected east/south metres anchored at 51.085 N,
115.755 W. Terrain elevations are sampled from the national 30m bare-earth DTM
(EPSG:3979) by bilinear reprojection and encoded at quarter-metre accuracy.
No vertical scaling, slope grading, grooming, or flattening is performed.
The Canadian HRDEM 1m and 2m mosaic tiles were checked over the resort: neither
contained valid elevation pixels. MRDEM is the real source, not invented
high-resolution cliff geometry.

## Source and reproducibility

- [NRCan MRDEM product specifications](https://download-telecharger.services.geo.ca/pub/elevation/dem_mne/MRDEM_MNEMR/CanElevation-MRDEM-Product-Specifications.pdf)
- [Open Government Licence - Canada](https://open.canada.ca/en/open-government-licence-canada)
- [CanElevation STAC](https://nrcan.github.io/CanElevation/stac-dem-mosaics/)

Natural Resources Canada, Medium Resolution Digital Elevation Model (MRDEM),
CanElevation Series. Produced using Copernicus WorldDEM-30 c DLR e.V.
2010-2014 and c Airbus Defence and Space GmbH 2014-2018 provided under
COPERNICUS by the European Union and ESA; all rights reserved. The organisations
in charge of the Copernicus programme by law or by delegation do not incur
liability for any use of the Copernicus WorldDEM-30.

The source DTM and DSM nationwide COGs are never downloaded in full. The
preprocessor reads exact bounded source pixels with HTTP range requests,
pins the SHA-256 of the little-endian float32 native arrays, records source
transform and raster dimensions, and permits a reusable local cache.
Natural canopy estimates use the companion MRDEM DSM minus DTM threshold of 4m
below 2350m; contiguous 30m runs create source-derived woodland areas. These
are coarse model-derived canopy estimates, not surveyed individual trees.

From the app directory, run:

    uv run --no-project --with rasterio --with pyproj --with numpy python scripts/prepare-sunshine-dem.py

Alternatively use Python with those three installed dependencies. Set
--cache to retain the native bounded source crops, or --output to regenerate
an isolated comparison module. The marker manifest is
scripts/sunshine-dem-sites.json.

## Geographic references and game routes

[Banff Sunshine's official expert freeride descriptions and photographs](https://www.skibanff.com/the-mountain/lifts-terrain/freeride-zones)
identify Delirium Dive at Lookout Mountain and Wild West on Goat's Eye. The
[official trail maps](https://www.skibanff.com/the-mountain/lifts-terrain/trail-maps)
and OpenStreetMap area references
[Delirium Dive](https://www.openstreetmap.org/way/739168528) and
[Wild West](https://www.openstreetmap.org/way/842328287) establish their distinct
geographic extents. Map reference: OpenStreetMap contributors, ODbL 1.0.
No copied tracks or map imagery are distributed. The game markers are original
selections from terrain morphology inside those areas, not historical runs.

The timed Delirium route begins at 2663.75m and ends at 2229.92m, through
three broad downhill control zones over approximately 846m. Freeride offers two
starts and two finishes in each of the separate mountain areas; cross-area
start/finish combinations are disabled rather than sending players uphill.
All eighteen permitted timed/open Basic/Advanced inputs completed. Actual
trajectory samples every 10m recorded no uphill or near-level stretches.
The selected Wild West lines are roughly 550-620m and drop 377-418m.

Two small optional wind-snow lips are based on actual downhill slope
breaks: Delirium (273,1026), grade -0.075 to -0.527 over adjacent 30m
intervals, and Wild West (-516,-1622), grade -0.369 to -0.579. The game
adds 1.05m and 0.85m respectively to express these local convexities;
these are not observations of exact snowdrifts. Exposed rock and snow
coverage are the shared game morphology-based material model.

The courses are fictional gameplay only, not recreation of operational resort
runs, real navigation, skiability or present snow/avalanche conditions.
