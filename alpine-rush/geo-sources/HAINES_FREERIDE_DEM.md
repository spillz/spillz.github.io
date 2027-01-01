# Haines / Little Jarvis freeride DEM

This is real high-resolution terrain, not a reconstruction of an authenticated Freeride World Tour track. KHNS documented **The Venue** near Little Jarvis Glacier about 35 miles up the Haines Highway ([2017 article](https://khns.org/freeride-arrives-this-week-for-third-haines-competition/)). The [2017 FWT event description](https://www.freerideworldtour.com/events/swatch-freeride-world-tour-haines-alaska-2017/) reported a start elevation of 1637 m, a finish elevation of 1019 m and about 600 m of vertical; a [2016 athlete sponsor report](https://www.scott-sports.com/cn/zh/news/wintersports/podiums-haines-scott) described an ENE face. [The 2026 official venue page](https://www.freerideworldtour.com/events/2026-yeti-alaska-pro/) lists 2100 m, 740 m and 45°. Public sources do not pin a precise launch location, so use the **Haines / Little Jarvis Freeride** name, not “exact The Venue.”

A DEM survey of the area found a plausible 2017-style ENE-facing face about 1.1 km west of the Little Jarvis Glacier GNIS point. It has a 1636.09 m game start at 59.4024373988° N, 136.4370444624° W and three separated, fictional bottom finish zones. The zones are game design, not safe route advice. The 2100 m candidate southwest of the glacier was rejected because the source service lacked verified 5 m coverage there. None of the course is intended for outdoor navigation or avalanche decisions.

## Sources and scale

- [USGS Alaska IfSAR 5 m 3DEP collection](https://data.usgs.gov/datacatalog/data/USGS%3Ae250fffe-ed32-4627-a3e6-9474b6dc6f0b), public US government elevation data.
- Source raster: AK_IFSAR-UpperSE-Lot2-C321_2012, ArcGIS image-server raster ID 8340 locked for the native-resolution crop. Fine GeoTIFF SHA-256 03d22710bd52ffa2767add43730c23e92759069aa0896220168d503945ddb7e4.
- Fine grid: 461 × 431, step 5 m, local X east, Z south, north-up rows. The crop is 2.3 km × 2.15 km; elevation 859.28–1739.98 m. No nodata, no artificial cliffs, no centerline flattening, no vertical exaggeration. The north/east axes are local equirectangular approximations from WGS84, not a survey-grade map projection.
- Four additional source GeoTIFFs, all locked to raster ID 8340: north 84f083dcfc9aa724440659db6885a5d440a584707b3aa3232ce133f0738719b7; south 2cf4438d9677d6a6358e524877ffd909f65f17c5791a1dbd6d073febcce573ee; west 36d1abcf4bdc3e00634cf48c875295e0056e788f554dfbd729322f606972bb4d; east 29d32ec9f5b6887ffaeae09092ad74b7abb4649d25566ed650e5d369f8a38e9b. West overlaps 31 columns of the original fine crop and matches it to within 0.000123 m before quantization; the assembled original playable crop is byte-identical. The 80 m fine-to-regional feather is now entirely outside the playable rectangle, not on the skiable source surface.
- Regional terrain: ±15 km at 100 m sample spacing. Region GeoTIFF SHA-256 22e102ea6b9bc7fd8d700a63a3e21a7be7fba97773a62822b8fd2241ca63dd2b. This is the backdrop only.
- Each grid stores absolute source elevations as a Base64-encoded little-endian signed int16 in 0.25 m units (max quantization error 0.125 m), the same representation as existing Alaska data.

## Game metadata

Helicopter game drop at X=0, Z=0, initial heading 55° ENE; no pre-recorded track or mandatory gates. Three fictional finish circles: north basin (825,−960; radius 55 m; 972.37 m elevation), glacier bowl (913,−578; radius 65 m; 1043.32 m), east bench (1039,−408; radius 60 m; 1080.28 m). They provide independent descent targets while allowing free routes over the actual topography.

Regenerate using python -B apps/alpine-rush/scripts/prepare-haines-freeride-dem.py --cache <directory> with Python requests, NumPy and Pillow. The pinned checksum checks intentionally stop on source changes. Independent tests: node --test apps/alpine-rush/tests/freeride-haines-dem.test.js.
