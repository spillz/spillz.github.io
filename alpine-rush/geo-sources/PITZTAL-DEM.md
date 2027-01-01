# Pitztal Wild Face

Two fixed maps share the measured Mittagskogel north face: the timed Wild Face (34) and a free descent (35). The timed map has five broad, ordered, grounded control areas but no slalom gates, route guide or groomed terrain. The free map offers two launch sites and two selectable valley destinations.

## Geographic basis

- [Freeride World Tour Pitztal qualifier](https://www.freerideworldtour.com/qualifier/events/2027-pitztal-wild-face-qualifier/) identifies the Mittagskogel north face as the timed competition. The [2018 rider information](https://www.readkong.com/page/pitztal-wild-face-rider-info-2018-4371740) describes the 4.6 km / 1,510 m historical event with five corridor signs and free choice of line otherwise. It names the summit, Jag, main chute, Muttler, Glacier Express and Mandarfen runout. Actual surveyed control coordinates were unavailable; the game's broad zones follow named descent geography and are gameplay approximations, not official course flags.
- Terrain: BEV and participating Austrian Länder 1 m ALS DTM, dated 15 September 2025, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Source tiles](https://data.bev.gv.at/download/ALS/DTM/20250915/) N2600000 E4350000 and N2650000 E4350000. scripts/pitztal-bev-source-manifest.json pins HTTP range offsets, source ETags, SHA-256s, crop bounds and datum. EPSG:3035 horizontal axes east/south; EVRF2000 Austria elevation datum.
- Native 1 m samples are decimated onto a 4 m game grid with quarter-metre elevation quantization, no smoothing, route flattening or groomed corridor. Regional panorama uses the 32 m source overview sampled at 32 m spacing. Fine grid is 3.0 × 4.9 km, 751 × 1226 samples; playable rectangle is 2.6 × 4.55 km. Shared source datum and height sampler drive rendering/collision. Both variants reuse one payload. Rock/snow classification and physically collidable outcrop generation operate on source morphology; material cover is a fictional winter condition, not observed snow-cover survey.
- Measured summit is approximately 3159.6 m; snowy, immediately skiable launch just below it is 3140.875 m. North shoulder launches at 3029.30 m. Historical event quoted summit altitude is 3173 m. Mandarfen finish is at 1674.5 m, near real [Rifflseebahn parking](https://www.pitztal.com/en/st-leonhard-im-pitztal/info/st-leonhardmandarfen-parking-space-rifflseebahn-1.html) at roughly 46.9687°N 10.8703°E. Glacier Express lower station destination is 1735.75 m near [OSM node 7619187582](https://www.openstreetmap.org/node/7619187582), 46.95825°N 10.87147°E. Course traverses the actual valley with a flat pushing runout. Verified pilot line is about 4.05 km horizontal, independent of organizer's 4.6 km claim.
- Woodland: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. Raw API response for bbox 10.856,46.946,10.883,46.972 is preserved gzip-compressed in scripts/pitztal-osm-woodland.osm.gz; manifest pins SHA-256. Closed forest ways and multipart rings are clipped and simplified at 3 m, respecting holes; no invented closure segments. Twenty-one polygons retained. freeride-woodland.js creates deterministic sparse collision/visual trees inside source areas subject to altitude, slope and bounded obstacle budget. Individual trees not surveyed. No unsupported glacier fissures or artificial cliff lips added.

## Reproduction

Python dependencies: numpy, requests, tifffile, imagecodecs, pyproj, shapely.

    python apps/alpine-rush/scripts/prepare-pitztal-dem.py --cache <terrain-cache>

The script uses pinned ranges (77 full-resolution blocks and six overview blocks), decodes raster samples, validates crop and raw woodland hashes, and writes src/geo-pitztal-data.js. A verified cached crop can regenerate offline. Source credits remain in metadata.

## Validation

    node --test apps/alpine-rush/tests/pitztal-geo.test.js

Fixture paths are test control inputs only, never production constraints. Both modes clear all five checkpoints and finish (499.70 s). All eight open launch/finish/control combinations finish (279.91–499.70 s) with ordinary steer/brake controls, zero sustained strong bare-rock travel and native terrain flight. Each variant has 240 source-contained tree colliders. Actual terrain-worker transfer measured 46.56 MiB for 540 groups (before woodland objects), below 192 MiB cap; not measured mobile frame rate. No terrain modified to support tests.
