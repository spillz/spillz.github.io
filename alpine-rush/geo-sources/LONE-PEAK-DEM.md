# Lone Peak / Big Sky

Two fixed Alpine Rush maps share the actual Lone Peak mountain terrain: timed Big Couloir (46, five required broad control zones) and open freeride (47, two launches and two independently selectable destinations). They are fictional game descents, not surveyed downhill competition itineraries or ski navigation/safety advice.

## Sources and geometry

- [Big Sky Resort terrain guide](https://www.bigskyresort.com/blog/terrain-variety-at-big-sky) describes the Big Couloir between two rocky faces, sustained approximately 50-degree pitch, and the A-Z / Headwaters chutes off the ridge. [Visit Big Sky factsheet](https://assets.simpleviewinc.com/simpleview/image/upload/v1/clients/bigskymt/Visit_Big_Sky_Fact_Sheet_digital_5_11_23_44__8a89574c-28fe-4e96-a4fd-1ef6df9dc833.pdf) reports approximately 1,400 ft vertical for Big Couloir. The game continues from the chute through The Bowl toward a lower east-facing basin, rather than claiming that the whole game line is the Big Couloir run.
- Terrain is USGS 3DEP public-domain [2022 Montana Statewide Phase 4 B22 1 m lidar DTM](https://prd-tnm.s3.amazonaws.com/StagedProducts/Elevation/1m/Projects/MT_Statewide_Phase4_B22/TIFF/USGS_1M_12_x46y502_MT_Statewide_Phase4_B22.tif), catalog item 88690 (published 2024). Direct source raster NAD83 / UTM zone 12N EPSG:26912, NAVD88. Its 1 m native pixel centers are decimated at 4 m spacing without averaging. Fine grid 4 × 3.6 km, 1001 × 901 samples, no missing elevations. 32 km wide regional panorama is USGS 1-arc-second 3DEP (item 2871; N46W112) projected/exported to the same CRS at 100 m spacing. All world height values quantized to quarter-metre. No artificial route grading, smoothing, fabricated crevasses or piste corridor.
- OSM © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. Original map extract preserved as gzip in scripts/lone-peak-osm.osm.gz; actual Big Couloir centerline [way 261246283](https://www.openstreetmap.org/way/261246283) from (-50,-126) at 3350.375 m to (496,-258) at 2985 m, 23 mapped vertices. The measured summit itself is 3405.08 m; the start is the actual snowy couloir entrance below it, not the summit building. The other launch is on the mapped [A-Z Chutes](https://www.openstreetmap.org/way/1366303380) ridge (800,-590) at 3048.875 m, facing southeast into the steep source chute. Grounded finish disks at lower east bowl and north basin are gameplay placements, both around 2491–2494 m. The five broad timed controls align with mapped Couloir, walls, lower chute, The Bowl and lower east face. No fixed slalom sequence or forced painted line between controls.
- OSM actual woodland polygons clipped to the terrain bounds, simplified at 3 m and represented with holes preserved. 420 source polygons, deterministic cap of 240 collidable trees per map. Individual trees are not surveyed tree stem locations, and all physical/visible trees remain within source polygons below 3100 m. The winter coverage model uses actual terrain morphology for snow-powder, ice and rock, not a measured snow-depth raster. The source chute center is snowy, with adjacent near-vertical exposed rock walls. Native A-Z relief already yields ballistic drops, so no synthetic jump feature needed.

## Reproduce

Python dependencies: numpy, requests, Pillow, tifffile, imagecodecs, pyproj, shapely.

    python apps/alpine-rush/scripts/prepare-lone-peak-dem.py --cache <terrain-cache>

The source manifest scripts/lone-peak-usgs-source-manifest.json pins source URL, ETag, 72 range offsets and SHA-256 hashes, crop SHA-256, coarse regional source response and OSM archive checksum. Verified cached crop regenerates offline. Source credit and license remain in metadata. Output src/geo-lone-peak-data.js is shared by both course variants.

## Validation

    node --test apps/alpine-rush/tests/lone-peak-geo.test.js

The input paths are regression-test-only waypoint series, not production controls. Race both modes uses measured Couloir and actual mapped Bowl and passes all 5 required zones (~275 s). Actual trajectory 2522 m, ascent 0.14 m, longest shallow 30 m / 5.7 s at 30 m sampling; no prolonged stoppage. Four freeride combinations in both modes, ~181–287 s. Alternate A-Z paths launch from genuine steep snow and produce native ballistic clearance roughly 4.5–7.3 m (1.9–2.2 s air). No terrain deformation or artificial jump. Generated terrain worker LOD transfer measured 48.91 MiB/624 groups, ~1.94 s in a local Node geometry test; not a mobile FPS claim.
