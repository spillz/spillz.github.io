# Everest real elevation terrain

**Fictional video-game routes. Not a surveyed ski route, climbing guide, navigation map or safety assessment.** The expedition setup and ski lines are fictional. The relief is derived from actual measured surface elevations, not a procedural mountain approximation.

## Source, license and credits

Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.

The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30.

No endorsement by the data provider, licensor, European Union or ESA is implied. Data distributed or communicated onwards remain subject to the [Copernicus WorldDEM-30 licence](https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf), including Article 6 attribution and liability notices.

- [AWS Open Data Registry: Copernicus DEM GLO-30 Public](https://registry.opendata.aws/copernicus-dem/), 2021 release.
- Data source: four actual public Cloud Optimized GeoTIFF tiles, latitude N27/N28 and longitude E086/E087, each 3,600 × 3,600, EPSG:4326, 1 arc-second. The generated module records each full URL and SHA-256 hash.
- Copernicus is a Digital Surface Model, with finite resolution and measurement error. For example, the interpolated cell at the stated surveyed summit coordinate (27.9881° N, 86.9250° E) is approximately 8,722 m, not the official Everest summit elevation. We preserve that source value without inventing a new summit measurement.

## Geographic terrain and route placement

- Equirectangular local metric projection centered on the stated summit coordinate (east and south axes); a shared 30 m local grid around all four routes and a 180 m regional grid spanning approximately 60 x 60 km. Bilinear resampling across source tile boundaries; integer-metre quantization.
- The four fixed, fictional game routes share real geographic terrain and are not GPS recordings of anyone's ski descent.

| Geographic course | Length | Finish DSM | Raw source descent |
|---|---:|---:|---:|
| West Ridge, toward West Shoulder | 3.790 km | 7,244 m | 1,478 m |
| Norton / Great Couloir, north-face foot | 3.649 km | 6,133 m | 2,588 m |
| Hornbein / Japanese Couloirs, north-face foot | 4.219 km | 6,001 m | 2,720 m |
| Southeast Ridge / South Col to Nepal Base Camp | 10.618 km | 5,286 m | 3,435 m |

West Ridge: the centerline is genuinely exposed. At 5 m sampling, both raw flanks are lower than the route at 77% of +/-60 m sections and 88% at +/-100 m. Median smaller flank drop at +/-100 m is approximately 40 m. The skiable course does not change these flanks or cap any downhill or uphill gradients; the actual pinned terrain determines control and collision.

Norton timing begins 115 m along the mapped summit line at the local DEM high point, rather than invent a peak at the survey coordinate or require an uphill approach. The mapped route is 3.649 km; the timed descent is 3.534 km. North Face: the two authored lines are geographically distinct (roughly 500 to 800 m apart through the upper/mid face), on the eastern Great Couloir and western Hornbein/Japanese regions. They finish on the lower north-face glacier, *not* Tibetan base camp farther along the Rongbuk valley. Norton's snowward guide traverses follow natural shoulders around severe headwall transitions. At the d2227–2267 solid central rock band, the guide now begins its 19 m eastern shift at d1800 and leads through a visible grounded approach gate at d2150 (x24 m), merging onto the existing x40 m snow shoulder by d2220. Both control modes pass all 25 gates; actual pilots take flight right of the rock band. These modify only navigation and gate placement, not any terrain elevations. The DEM resolves large landforms but cannot resolve individual snow features or vertical/overhanging surfaces at sub-cell scale. Measured 30 m headwall drops use the same raw terrain surface.

South Base Camp: authored line follows summit/SE Ridge, Balcony, South Col, Lhotse Face, Camp II, Western Cwm and Khumbu Icefall to the Nepal Base Camp vicinity (28.00249 N, 86.85298 E; raw DEM ~5,286 m). The South Col, Balcony and Camp II geographic anchors match the vicinity of the stations reported in [Can Water Vapor Transport over the Himalayas above 8000 m asl?](https://www.mdpi.com/2073-4441/14/11/1671), Table 1. Base Camp itself covers an area, and the endpoint is not a claim about any specific camp location on a moving glacier. This extended route includes actual uphill as well as steep downhill terrain; no synthetic ski corridor is carved into the glacier.

Geographic references used only for broad landmark context:
- [The American Alpine Journal 1983, Great Couloir](https://www.mountainguides.com/pdf/first_everest_aaj1983.pdf#page=3): Great Couloir below the summit and above the Central Rongbuk Glacier.
- [National Geographic: Hornbein/Japanese Couloir linkup](https://www.nationalgeographic.com/adventure/article/jim-morrison-first-ski-mount-everest-north-face?linkId=869477449): the two named western channels; no reconstruction of that skier's route.
- [Heat Balance When Climbing Mount Everest, weather station locations](https://www.frontiersin.org/articles/10.3389/fphys.2021.765631/pdf#page=6): the southern approach's major landmarks.

Renderer and collision use the same route-specific sampler, `everestWorldHeight(x,z,course.dem)` and `everestHeight(course,x,d)`, in `src/everest-dem.js`. Height is the shared pinned raw raster elevation minus the launch datum, at 100% vertical scale. There is no centerline profile correction, terrain smoothing, cross-slope flattening, grade cap, or corridor-specific elevation change. The regional terrain uses a lower-resolution geographic grid, with a feather only at the perimeter of the fine raster, not around ski routes. Route knot elevations in the generated metadata are raw source samples retained for provenance and do not participate in gameplay collision. All source tiles and SHA-256 hashes remain pinned, and all courses share the identical fine/region height arrays.

## Reproduction

From the repository root, after installing Python dependencies `numpy`, `Pillow`, and `requests`:

```
python apps/alpine-rush/scripts/prepare-everest-dem.py --cache <local DEM cache folder>
```

The script downloads the four openly licensed COG tiles if absent, validates dimensions/georeferencing, samples terrain, and writes the deterministic, compact `apps/alpine-rush/src/everest-dem-data.js`. The original source TIFFs are not shipped in the game. The generated artifact is about 708 KB before bundler compression. At runtime no external DEM request, API credentials, or imagery service is needed.

## Everest freeride

The free-ski map reuses the identical Copernicus raster, projection, regional
feathering and absolute source heights described above. No second DEM is shipped,
no course ribbon is carved, and no interpolated individual boulders or surveyed
micro-cliffs are claimed from the 30 m source resolution. Exposed rock has the
same geographic material/contact rules as the gated Everest maps.

Twenty-four procedural snow lips supplement measured upper shelves shared by
all Everest modes. These snow accumulations are at most 1.65 m thick, with
bounded 7–12 m half-width and 23 m longitudinal footprint, and are not surveyed
cornices. The raw DEM and macro relief remain unchanged; both collision and
locally refined rendered mesh sample the same height augmentation.
The deterministic native-terrain scan sampled 132,717 positions, found 82
morphology-qualified shelves, retained 27 independent clusters at >=85 m
spacing, and accepted 18 that support real takeoff and landing in both
controls, in addition to the six original reference shelves. Run
node scripts/prepare-everest-snow-lips.mjs --candidates from this app
to reproduce candidate coordinates, then node --test tests/everest-snow-lips.test.js
to validate the accepted sites.

The fixed fictional open map has a 5.3 km by 4.6 km playable geographic extent
around the north and west faces. Choose Summit (the actual summit coordinate),
North crest or West crest and one of West Shoulder (~7,260 m), Norton glacier
basin (~6,137 m) or Hornbein glacier basin (~5,969 m). The 30 m DSM samples the
summit vicinity at approximately 8,721 m, not the surveyed peak height; the game
does not add an artificial peak to correct this. The named regions orient the
player on the map, not an actual descent itinerary or claim of safe ski access.
There are no obligatory gates, artificial guide corridor, or helicopter intro.
All nine launch/finish combinations are covered by control-only physics tests
in both modes. Test routes use measured terrain and are not provided as in-game
assistance.
