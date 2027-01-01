# Utah terrain: Snowbird / Alta and Snowbasin

These four fixed game courses use measured Wasatch topography at geographic scale, not a procedurally graded path. Snow and rock cover, individual trees and game checkpoints/gates are modeled; they are not surveys of current ski conditions or real-world navigation/safety guidance.

## Sources and reproducibility

* Terrain: U.S. Geological Survey [3DEP / The National Map](https://www.usgs.gov/3d-elevation-program/about-3dep-products-services), public-domain USGS elevation data ([credits](https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits)). The [Utah Geospatial Resource Center](https://gis.utah.gov/blog/2026-03-04-new-10m-dem/) reports statewide 0.5–1 m lidar coverage. The game stores the exact pinned metric elevation exports quantized to 0.25 m, with no vertical exaggeration or terrain smoothing.
* Snowbird/Alta: 4 m samples of best-available 1 m lidar mosaic, 1,101 × 1,251 points, EPSG:26912 (NAD83 / UTM zone 12N), NAVD88 height, projected origin E444626.5 N4489232.5. The source catalog intersects UT Central QL1 2018, Utah Statewide N Central 2020, and NV USFS R4 D23. No individual project lock covers the entire ski-area crop; the complete actual service mosaic is pinned by response URL and SHA-256. The surrounding 100 m backdrop is separate from the close terrain.
* Snowbasin: 2 m metric samples of the locked USGS 1 m native lidar item 47679, UT Statewide N Central 2020 A20, 1,851 × 1,151 points; EPSG:26912, NAVD88, E425862.5 N4561914.5. Grizzly and Wildflower import the same source grids and woodland geometry, with 100 m surroundings. Neither race changes actual surveyed elevation.
* Route and woodland: [OpenStreetMap contributors, ODbL](https://www.openstreetmap.org/copyright). Filtered source extracts `scripts/snowbird-osm.osm.gz` and `scripts/snowbasin-osm.osm.gz` preserve original piste, lift and woodland geometry from the public map API, including woodland relation boundaries and roles. The manifest records the extraction bounds and SHA-256 hashes. The woodland polygons are clipped and simplified within the measured crop; individual game trees are deterministic instances inside the source polygons, not surveyed tree positions.
* Rebuild with Python (NumPy, Requests, Pillow, pyproj and Shapely):
  ```sh
  python scripts/prepare-utah-dem.py --resort all --cache /path/to/source-cache
  ```
  The script refuses a changed TIFF or OSM snapshot rather than silently substituting another source. Exact terrain export URLs, cache filenames, grid extents and hashes are in `scripts/utah-dem-manifest.json`. `scripts/snowbird-course-sites.json` contains the authored test-validated gameplay sites, not new survey data. Regeneration emits `src/geo-snowbird-data.js`, `src/mapped-race-snowbasin-terrain.js`, and the two Snowbasin metadata modules.

## Snowbird / Alta (64–65)

[Snowbird's winter terrain map](https://www.snowbird.com/the-mountain/maps/winter-trail-map/) identifies the Cirque, Mount Baldy and the Peruvian area; the OSM Upper Cirque piste is way 776844942 and Baldy Chutes area way 770892103. The timed course begins on the actual Upper Cirque ridge, descends the mapped chute into Peruvian Gulch and finishes near the lower Peruvian base. The five broad mandatory control circles mark approximate gameplay points, not a prescribed line between them. Skiers may choose other natural lines between controls.

| Launch | Local projected x,z (m) | Terrain elevation | Reachable game finishes |
|---|---:|---:|---|
| Upper Cirque ridge | 380, −1295 | 3204.63 m | Snowbird Peruvian base |
| Mount Baldy crest | 1370, −1825 | 3362.81 m | Snowbird Peruvian / Alta Wildcat |
| Lower Baldy chute | 1285, −1910 | 3326.06 m | Snowbird Peruvian / Alta Wildcat |

Snowbird Peruvian (−90,−3120) is at 2485.5 m near the lower lift approach; Alta Wildcat (1330,−3870) is at 2619.94 m near the separate actual Wildcat base approach. Crossing to Alta from Upper Cirque was not offered because tested lines require large uphill traverses. Control-center race distance is 2208.69 m, with ~719 m launch-to-target relief. Actual input-only test routes completed the five controls and all five allowed open pairs in Basic and Advanced control modes. The timed test ski path is ~2218 m, with ~706 m cumulative descent, ~7 m ascent, and a maximum 90 m shallow segment. The open test paths have ~0.4–12 m cumulative ascent. Lower Wildcat run-out is genuinely gentler terrain.

## Snowbasin (68–69)

Snowbasin's [Olympics information](https://www2.snowbasin.com/discover/2034-olympics/) confirms that the 2002 Olympic downhill pistes remain accessible as named ski trails. The [IOC-era organizer map](https://www.london.gov.uk/sites/default/files/technical_manual_on_media_written_and_photographic.pdf#page=203) and FIS results identify the official 2002 start and finish elevations. We use the current connected OSM piste centerlines, rather than inventing precise historical gate positions.

| Race | Actual game horizontal length | Current mapped route horizontal / 3D | Game start → finish | 2002 official length / vertical | Game gates |
|---|---:|---:|---:|---:|---:|
| Grizzly | 2,769 m | 2,789 / 2,959 m | 2833.6 → 1952.1 m | 2,860 / 883 m | 38 |
| Wildflower | 2,857 m | 2,885 / 3,021 m | 2743.0 → 1952.1 m | 2,694 / 800 m | 40 |

FIS [men's downhill results](https://medias1.fis-ski.com/pdf/2002/AL/1551/1551RLR0.pdf#page=1) give Grizzly 2,831→1,948 m with 38 gates. Wildflower's 2002 event start/finish were 2,748→1,948 m (the game uses the current skiable start/finish approach and approximated game gate count, not the event gate layout); the [Utah visitor information](https://www.visitutah.com/places-to-go/utah-ski-resorts/snowbasin) describes the current Women's Start/John Paul/Wildflower/City Hill/finish sequence. The terrain is unchanged: only the horizontal course frame is rounded within 5.82–6.70 m of the mapped piste line. This avoids coordinate folds in the actual bends. The current route length is not claimed to equal the historical measured race distance.

Grizzly uses OSM ways 773903363 (start), 1304937858 (downhill), 770947063 (shared middle), 773903365 (Grizzly Finish), 773903374 (FTS to common lower connector) and 770947066 (shared final approach). Wildflower uses 773903366 (start), the first shared portion of 1304937858, 770947063, 770947064 (Needles), 770947065 (City Hall), and 770947066 (Wildflower Finish). The game simulates separate fixed races, sharing the measured terrain and finish vicinity. Both support fast real native rollovers; input-only regression pilots completed all gates at pace caps 16, 22 and 30 m/s in Basic and Advanced (12 runs). Gameplay gate positions are original authored approximations on the current piste.
