# Rogers Pass – Youngs Peak / Asulkan Valley

Fictional routes on actual Selkirk Mountain topography in Glacier National Park, British Columbia. [BC Geographical Names](https://apps.gov.bc.ca/pub/bcgnws/names/25323.html) identifies Youngs Peak near 51°12′19″N, 117°26′52″W. The actual geographical descent follows the broadly northwest Youngs Peak and Asulkan winter-route terrain, as described for [Seven Steps to Paradise](https://www.onxmaps.com/backcountry/blog/the-fifty-seven-steps-to-paradise), while the distinct Forever Young shoulder approaches the steeper northern couloir terrain. The course does not claim to reproduce the exact historical ski track and finishes above the flat trailhead exit.

## Source

[Parks Canada: 2015 LiDAR Coverage for Glacier National Park](https://open.canada.ca/data/en/dataset/3e722a0f-3d34-40f1-9b03-08ef1be5fcde) (Open Government Licence – Canada). The public merged-DTM archive `mrg_dem_8m.zip` contains `8m_dtm.tif`; its actual raster metadata specify a 10m cell size in NAD83 UTM11N EPSG:26911, not 8m. The Youngs Peak summit lies outside the survey's published individual LAS coverage, so this game uses the **published merged 10m terrain grid**, not purported 1m LiDAR measurements at this summit. HRDEM 1m/2m tiles were tested at the site and contain no valid summit pixels. The exact 501×471 native close samples and 201×201 regional 150m samples come from the published merged source grid with quarter-metre height encoding, no terrain rescaling or grooming. Full ZIP and TIFF SHA256 are pinned in `scripts/prepare-canadian-bc-dem.py` and the generated module.

Local geographic raster origin E468720.6096423962 N5672767.436506671. The pinned `scripts/rogers-pass-osm.osm.gz` is an OpenStreetMap source extract (© OpenStreetMap contributors, [ODbL](https://www.openstreetmap.org/copyright)). Relevant actual route ways include Young's Peak Traverse 1308085557, Young's Peak 1308085553, Asulkan Cabin Winter Route 1308085577, Forever Young Couloir 1308085547 and Forever Young 1308085556; cabin building 1136517403. These support location and route geography; game controls are independently selected broad areas. Source woodland polygons generate sparse actual forest colliders below treeline.

Reproduce (Python with rasterio, pyproj, numpy):

```powershell
python apps/alpine-rush/scripts/prepare-canadian-bc-dem.py --region rogers-pass --cache <cache>
```

The preparation script obtains the exact pinned publicly released archive (~246MB) if absent. Game data is under 1 MB before compression and lazy-loaded. No external map request at game runtime.

## Game sites and validation

Timed course: Youngs Peak snowy summit shoulder 2806m, four broad zones along the upper/lower glacier, Cabin ridge and valley mouth to Lower Asulkan valley 1573m (finish radius 85m). The actual tested line is approximately 3.32km with 1211m descent and no substantial uphill detour.

Open starts: Summit, Upper Asulkan glacier (2538m), Forever Young shoulder (2656m). Finish options: Lower Asulkan valley, Lower glacier apron (1945m). The Forever Young shoulder-to-apron pairing is not selectable because the tested paths encountered steep rock/landing hazards; the separate route to lower valley is proven. No route is mandated in freeride. All 12 timed/open control combinations complete using actual steering and brake inputs from normal Start/countdown, no edited player state or smoothing. Tests: `tests/canadian-bc-geo.test.js` and `tests/rogers-pass-pilot-lines.json`. These are game routes, not real-world ski navigation or current mountain conditions.
