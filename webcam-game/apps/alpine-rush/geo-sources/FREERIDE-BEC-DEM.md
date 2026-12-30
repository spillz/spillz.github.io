# Bec des Rosses, Verbier: real freeride terrain

**Current game:** see [unified Bec terrain and tested choices](BEC-ASPECTS-DEM.md). This original northern source-grid description is retained as a provenance reference for the exact overlapping source samples; the playable map now covers all aspects of the mountain.

**Fictional open freeride game area. Not a surveyed competition route, navigation aid or safety assessment.** The game is geographically inspired by the North Face and uses actual terrain elevations without constructing a prescribed ski line. Start/finish markers, snow, and any game hazards are fictional.

## Source and attribution

Source: Federal Office of Topography swisstopo (© swisstopo). The [swissALTI3D](https://www.swisstopo.admin.ch/en/height-model-swissalti3d) digital terrain model is available under the [swisstopo terms of use for free geodata and geoservices](https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices), which require source attribution. The [attribution guidance](https://www.swisstopo.admin.ch/en/source-reference-ogd-swisstopo) explains that the published application may provide this credit centrally. No endorsement by swisstopo or the Freeride World Tour is implied.

The preparation script uses 49 official [2024 swissALTI3D COG](https://data.geo.admin.ch/api/stac/v0.9/collections/ch.swisstopo.swissalti3d) tiles from the official STAC service. Each tile is 500×500 cells at 2 m, with horizontal LV95 / EPSG:2056 and vertical LN02 / EPSG:5728. The 7 km square source mosaic covers the entire game window and surrounding mountains. Each URL, acquisition/release identifier and SHA-256 is pinned in `scripts/bec-swisstopo-tiles.json` and the generated data. High-altitude photogrammetric accuracy varies; native 2 m cell spacing does not imply centimetre accuracy, and a bare-earth DEM does not include a seasonal snowpack or cliff overhangs.

The [Freeride World Tour's Bec des Rosses event description](https://www.freerideworldtour.com/events/2026-yeti-xtreme-verbier/) identifies the mountain as 3223 m, with approximately 600 m vertical and a steep north face featuring ridges, couloirs and cliffs. The [Verbier resort](https://verbier4vallees.ch/en/experiences-in-verbier/freeriding) independently identifies the north face as the iconic competitive venue. These are context for the geography and gameplay, not sources of any ski track.

## Terrain interpretation

- The approximate geographic summit 46.07194 N, 7.29889 E transforms via official [swisstopo REFRAME](https://geodesy.geo.admin.ch/reframe/wgs84tolv95?easting=7.29889&northing=46.07194&format=json) to LV95 E2589186.6/N1102278.5. The nearby actual sampled crest, at E2589273/N1102279, gives 3222.502 m in the 2024 source (consistent with the reported 3223 m peak). Game world origin is that raster pixel centre, x east and z south, heading 0 facing north.
- The game uses the native 2 m local elevation grid (801×826 cells) and a 20 m sampled regional grid (350×349 cells), quantized to quarter-metre signed little-endian int16. There is no route smoothing, artificial grade cap, local ribbon or vertical rescaling: every coincident regional and local point represents the same quantized source elevation. Surface sampling and collision should use the shared bilinear world sampler; no separate course-line geometry is implied.
- Actual upper face steepness varies greatly and genuine terrain cells exceed 2.5 grade (68 degrees) locally. The finite-resolution DEM represents broad cliff and shelf morphology but cannot encode overhangs or sub-cell obstacles. The open playable rectangle and three bottom destination circles are fictional game parameters; the actual centre elevations are measured from the source.

| Game destination | Local elevation | Vertical below crest |
|---|---:|---:|
| West basin | 2634.04 m | 588.5 m |
| Central basin | 2618.88 m | 603.6 m |
| East apron | 2682.44 m | 540.1 m |

There is no implied mandatory line. Local slope tests at the destination centres use a 40 m baseline; these are gameplay placement checks, not real snow conditions or safety judgments.

## Reproduction

From the repository root, using Python with `numpy`, `Pillow` and `requests`:

```
python apps/alpine-rush/scripts/prepare-freeride-bec-dem.py --cache <local DEM cache folder>
```

The script downloads only the pinned files if absent, validates their exact SHA-256, dimensions, data type and pixel size/georeferencing, and writes `src/freeride-bec-dem-data.js`. The generated asset is about 2.10 MB before bundler compression; source TIFFs are not distributed and no live geodata service is required to play. Include the source credit in the published application and any exported terrain image.

## Expanded north-face launches

The original three starts and nine start/finish combinations retain their identities, terrain and scores. A wide native 2 m ridge-footprint survey identified 30 spaced snowy launch candidates; four additional geographically distinct starts passed real game control tests from countdown through finish in both Basic and Advanced. Coordinates here are local world metres from the sampled summit, east positive x and north positive d. Snow cover is our shared inferred material field, not observed winter conditions.

| Launch | x, d (m) | Native elevation | Valid finish zones | Actual pilot time |
|---|---:|---:|---|---:|
| Far west crest | -540, 240 | 3011.25 m | West basin | 71 s |
| West rib | -220, 90 | 3083.25 m | Central basin | 65 s |
| Upper east shoulder | 80, 10 | 3168.25 m | Central basin | 88 s |
| Far east ridge | 420, 100 | 2992.75 m | West basin, Central basin, East apron | 75-129 s |

Fifteen total offered combinations (30 input-only mode trials). The six unsupported new cross-face choices are not offered, rather than pretending every direct line is skiable. Each new start/destination ID creates a separate best-time key; unchanged records remain comparable. No new surveyed route or exact competition start is claimed. The FWT competition uses north-face starts, including alternatives; other faces would be separate terrain regions, not an extension of this downhill boundary.