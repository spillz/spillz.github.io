# Whistler Mountain — Peak to Valley / open freeride

## Actual route and provenance

The full classic Peak to Valley course is modeled from the official **2025** race rules, which specify The Saddle, skier-left of the Peak Express chair base and the snowmaking reservoir, Old Man, Upper and Lower Franz's, and finish at Whistler Creekside base. Tourism Whistler gives approximately 5.6 km, 1,400 m vertical and close to 180 gates. The recreation follows those named mapped pistes, rather than inventing a downhill path between race endpoints. Race years differ: the official 2026 results report a 4,726 m, 1,289 m, 142-gate Saturday course, 2,099–810 m. This is the historic full course, **not** the shorter 2026 variant or surveyed race gate positions.

- [Whistler Blackcomb 2025 race rules](https://www.whistlerblackcomb.com/-/aemasset/sitecore/whistler-blackcomb/pdfs/winter-2024-2025/20250129_WB_peak-to-valley-race-rules_001.pdf)
- [Tourism Whistler Peak to Valley race overview](https://www.whistler.com/blog/post/whistler-peak-to-valley-race/)
- [2026 official race results](https://www.whistlerblackcomb.com/-/aemasset/sitecore/whistler-blackcomb/pdfs/winter-2025-2026/20260302_WB_peak-to-valley-race-results_001.pdf#page=2)
- [Whistler Museum history](https://whistlermuseum.org/2016/02/20/6393/)

Pinned extract: scripts/whistler-osm-route.json, from [OpenStreetMap](https://www.openstreetmap.org/) (ODbL 1.0). The Saddle way 33209909; Peak Traverse 48083117 (indices 31–48 inclusive); Old Man 255941584 (index 3 onward); Franz's 47941294. Peak Traverse and Old Man share the exact node at their junction; there is no invented uphill transfer via Pony Trail. The 24 m gap from the Old Man endpoint to Franz's start is a short inferred snowfield connector, not a surveyed route section. Horizontal guide corners are lightly rounded to permit turning; the bare-earth terrain is not reshaped.

Actual game route: 5,574 m horizontal arc length, 2,090 m start (50.0559863N, 122.9504651W), 660 m finish (50.0937196N, 122.9879817W), 1,430 m vertical. Saddle ends d=1,238 m, Peak Traverse d=1,532 m, Old Man d=2,391 m. 168 game gates at about 33 m intervals; conservative widths 6.5 m along the traverse and 11 m on broader sections are gameplay estimates, not real piste width measurements. Historic flats are preserved, not removed. All gate terrain and skiing support query the same elevation grid.

## Terrain

- [Natural Resources Canada Medium Resolution Digital Elevation Model](https://open.canada.ca/data/en/dataset/18752265-bda3-498c-a4ba-9dfe68cb98da), MRDEM-30 bare-earth DTM and companion surface model, Open Government Licence – Canada.
- Actual 30 m national source, sampled onto 30 m local east/south world grid at quarter-metre height precision; 150 m regional context. Horizontal sample spacing is **not** 2 m detail. 30 m summer terrain will not resolve narrow ski-trail banks, tiny snowmaking features, individual jumps or winter groomer heights.
- Native HRDEM STAC identified BC-Squamish_2016-1m but actual DTM summit and mid-mountain pixels are nodata; lower valley coverage exists, not used to fabricate high-resolution mountain relief. A 1 m Whistler survey is reported, but no verified open full-mountain raster was found.
- DTM SHA256 230edfd1b829e4b38c9592ea07834ce2b6ec281b49cb9333817d4c828c52bc6c; DSM SHA256 7f1e14f196b16250e21b7e5dc2d7ac4ba3f31fd66d138fc73f46c39f8ca3f3e2. Hashes cover exact bounded native 1333 × 1334 Float32 windows, little-endian row major, EPSG:3979, affine 30 m pixels. Source URLs and affine inside data.
- DSM-minus-DTM canopy threshold >=4 m below 2,100 m defines 285 contiguous forest rectangles; game tree locations are sampled, not surveys of individual trees. Mapped race removes trees from piste footprint; open freeride uses same source-derived canopy without a prepared route. Source arrays are shared lazily by both adapters, not duplicated.

## Freeride and validation

Open Whistler Bowl uses the same source grids, no prepared piste or compulsory route. The two launches are game sites on actual terrain, not named surveyed celebrity lines: Whistler Peak ridge (2,170 m) and upper bowl (2,089 m), with alternatives to Lower Whistler Bowl (1,830 m) and Western snow bench (1,707 m). All four start/finish pairs are viable and distinct; two mode pilots each complete in 48–92 s, about 595–1,101 m actual travel, with <1 m total ascent at 30 m profile cadence. Race Basic and Advanced input-only pilots pass all 168 gates in 307.45 / 306.72 s, with ~7 m actual ascent, 240 m near-flat over 21 s, longest shallow 180 m / 16.5 s. No hill flattening.

Rebuild with Python NumPy, rasterio, and pyproj: python scripts/prepare-whistler-dem.py. Then node --test tests/whistler.test.js. Generated file src/whistler-shared-data.js is shared by src/mapped-race-whistler-data.js and src/geo-whistler-data.js; source route and freeride anchors are separately tracked JSON.
