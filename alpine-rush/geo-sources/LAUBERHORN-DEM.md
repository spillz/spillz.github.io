# Lauberhorn / Wengen — mapped geographic race

**Game interpretation, not a surveyed current race gate layout, official course endorsement or route guidance.** The race line follows continuous open mapping of piste 45. Navigation markers and any represented structures are game-scale interpretations.

## Data and attribution

- [swisstopo swissALTI3D](https://www.swisstopo.admin.ch/en/height-model-swissalti3d), 2019 acquisition: 25 verified native 2 m bare-earth LV95 (EPSG:2056, LN02) GeoTIFF source tiles. The compact playable raster uses native 2 m centers at quarter-metre elevation quantization.
- [swisstopo swissALTIRegio](https://www.swisstopo.admin.ch/en/height-model-swissaltiregio-20240405): 9 native 10 m XYZ regional elevation source tiles, sampled to a 40 m regional grid for distant Eiger, Monch, Jungfrau and the surrounding Bernese Oberland. Source: Federal Office of Topography swisstopo (© swisstopo). [Terms of use](https://www.swisstopo.admin.ch/en/conditions-geodata).
- [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), Open Database License (ODbL 1.0). The route extract in `scripts/lauberhorn-osm-route.json` is available under ODbL, derived only from continuous mapped ways [52331677](https://www.openstreetmap.org/way/52331677), [670568315](https://www.openstreetmap.org/way/670568315) (tunnel), and [670568314](https://www.openstreetmap.org/way/670568314). The extract contains the source geographic polyline, not a copied ski map. Its full source response hash and source URL are recorded.
- [Official Lauberhorn downhill](https://www.lauberhorn.ch/en/races/downhill/) and [Jungfrau ski region piste 45](https://www.jungfrau.ch/en-gb/jungfrau-ski-region/lauberhorn-race-track/): factual race context, nominal length 4,480 m, vertical drop 1,028 m, start 2,315 m and finish 1,287 m. No official map imagery or logo is included.

## Geometry and playable line

The complete mapped OSM piste is 4,092.7 m projected horizontally, approximately 4,260.3 m in 3D using the native elevation profile; the actual World Cup ski line and surveyed slope length differ. The source path is preserved, with a 4 m horizontal-only filter rounding individual navigation-polyline corners (full horizontal guide 4,081.3 m). The timed race ends at 3,973 m, near the official finish altitude (native DTM 1,287.0 m); the rest of the mapped trail remains as runout. The start source height is 2,317.8 m. The race uses 100% vertical scale without a smoothed height profile, corridor flattening or grade caps.

The route traverses the real steep Hundschopf region, technical Kernen-S, Wasserstation and lower steep straight. Named feature locations apart from the mapped start and rail underpass are approximate, derived from the official sequence/elevations and geographic slope/turn morphology. [Jungfrau Marathon's Lauberhorn Run](https://www.jungfrau-marathon.ch/en/lauberhornrun.html) places Hundschopf at about 2,000 m. Woodland beside the lower course is illustrative, not surveyed individual tree positions.

The 9 m official Wasserstation underpass is mapped independently by OSM way 670568315 (guide distance 2,127.94–2,136.90 m). The bare-earth source ground already descends about one metre continuously under the railway, so no tunnel-shaped height modification is necessary. The rail/arch structure is a separate visual route feature; its exact engineering dimensions are not surveyed from this terrain data.

## Reproduction

Install Python dependencies `numpy`, `Pillow`, and `requests`, then from repository root:

```
python apps/alpine-rush/scripts/prepare-lauberhorn-dem.py --cache <DEM-cache-folder>
```

The script verifies every downloaded file against `scripts/lauberhorn-dem-sources.json` SHA-256 hashes, checks native source georeferencing and grid dimensions, derives a compact data module, and samples the unchanged source terrain. The original source TIFFs/XYZ files are not shipped. The race module is loaded only when selected. Terrain renderer and collision sample the same raw raster; no runtime network access is needed.

Actual control-only pilots in both modes navigate every gate at variable speed, including the narrow mapped tunnel, reaching about 97 km/h. Unwise constant-speed approaches to tight slopes can fail. These are game acceptance fixtures, not advice for skiing the real course.
