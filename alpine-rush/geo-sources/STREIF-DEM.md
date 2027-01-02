# Streif (Kitzbühel) race terrain

This fixed course is a game interpretation of the Streif downhill at Kitzbühel. The organizer's [official downhill description](https://hahnenkamm.com/en/racetracks/the-streif-downhill/) specifies 3,312 m, an 860 m descent from 1,665 to 805 m, and maximum grade 85%. The mapped OSM track has 3,377.5 m of **horizontal** centerline including the tourist run-out. The race stops at the measured 805 m elevation (3,089 m along that centerline). Rounding the horizontal station frame within about five metres of mapped points results in a 3,050 m game-coordinate distance. This is not the official surveyed along-snow race length, and the terrain is not stretched to force those numbers to match. The DEM start and finish elevations are approximately 1,662.5 m and 805.1 m. The native source has an 86.3% maximum five-metre centerline gradient. Mausefalle, Karussell, Steilhang, Brückenschuss, Gschöss, Alte Schneise, Seidlalmsprung, Lärchenschuss, Oberhausberg, Hausbergkante, Traverse, Zielhang and Zielsprung are tied to their mapped geographic positions rather than invented features.

## Terrain data

**Terrain attribution:** BEV (Bundesamt für Eich- und Vermessungswesen) and participating Austrian Länder, ALS DTM 1 m, stichtag 15 September 2025. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Source dates label the nationwide data mosaic, not the exact flight date. [Official product description](https://www.bev.gv.at/Services/Produkte/Digitales-Gelaendehoehenmodell/ALS-Hoehenraster.html).

The four source tiles are EPSG:3035 (ETRS89 / LAEA Europe), with EVRF2000 Austria orthometric elevations. The local rendering axes increase east and south. Tile metadata declares standard CC BY 4.0 and unrestricted access:

- [N2700000E4450000](https://doi.org/10.48677/b3b3d87d-157b-48a9-beb6-b731029e28b4)
- [N2700000E4500000](https://doi.org/10.48677/1d2d42c2-10dc-4be6-9917-8784d1cfe37c)
- [N2650000E4450000](https://doi.org/10.48677/d12e5cc1-d4cd-4620-8999-2663c62c0ac9)
- [N2650000E4500000](https://doi.org/10.48677/83536688-cf8f-4006-a44b-3936d5f7175f)

The reproducible build reads the native 1 m source lattice, verifies overlapping tile samples, and selects every second point for a 2 m fine terrain grid. Surrounding mountains use the 16 m COG overview resampled to 20 m. Elevation samples are quantized to 0.25 m; neither slopes nor terrain under the race line are flattened, scaled or otherwise edited. The terrain/snow/piste depiction is a game interpretation of bare-earth terrain, not the race-day snow surface. Shadows, vegetation and gate placement are game assets, not the official event setup or a navigational/safety product.

## Route data

The reference polyline is [OSM relation 12870777](https://www.openstreetmap.org/relation/12870777), version 3, retrieved 30 December 2026. **© OpenStreetMap contributors**, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/), [copyright and licensing](https://www.openstreetmap.org/copyright). The actual mapped woodlands are included from separately pinned `scripts/streif-osm-woodland.json`: closed OSM forest/wood ways and multipolygons, including inner rings, clipped and simplified 3 m for rendering. The geographic forest areas are licensed ODbL 1.0, and the project does not claim these are individual surveyed tree locations.

The separately provided `scripts/streif-osm-route.json` (ordered 128 source nodes, way IDs/versions and relation metadata) and the derived geographic centerline/landmarks in the generated module are available under ODbL 1.0. The DEM remains CC BY 4.0; project code is not part of the OSM-derived database. The route file omits contributor account names but retains source IDs/versions and source download hash. The horizontal navigation frame is rounded for a nonfolding track coordinate system; the original source route remains inspectable. Gate positions and playable widths are authored game markers, not official gate or piste measurements.

## Rebuild

From the repository root:

```powershell
python -m pip install numpy requests tifffile imagecodecs pyproj shapely
python scripts/prepare-streif-dem.py --cache <download-cache>
```

The cache contains pinned `streif-bev-native1m.npy` and `streif-bev-region20m.npy` derived from the range blocks listed in `scripts/streif-bev-source-manifest.json`. If missing, the builder retrieves just the necessary HTTP ranges from the official multi-gigabyte COGs and verifies the source ETag, block offset/length and SHA-256. The corresponding quantized whole-crop checksums are also pinned. Source changes fail closed; do not silently bless new data. The generated `src/mapped-race-streif-data.js` is loaded only for this course.
