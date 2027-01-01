# Alaska heli-skiing: real terrain

**Fictional game course on native elevation data. Not a surveyed ski descent, navigation map or safety assessment.** This course is a geographic interpretation of the exposed south crest and southwest ridge dogleg in the Chugach near Cordova, not a reconstruction of anyone's actual ski track. The helicopter drop, powder conditions, hazards and ski line are gameplay.

## Source and reproducibility

- [U.S. Geological Survey, The National Map, 3DEP 5-meter Alaska DEM collection](https://data.usgs.gov/datacatalog/data/USGS%3Ae250fffe-ed32-4627-a3e6-9474b6dc6f0b), public-domain elevation data; no endorsement implied.
- [USGS 3DEP ImageServer](https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer), public bare-earth elevation service. At the supplied approximate summit coordinate the identify service returns the 2012 acquisition **AK_IFSAR-CopperRiver-C285_2012**, Alaska 5 m dataset, 2014 publication, NAVD88 vertical datum (catalog object IDs 8171 and 8242). The game local source is a bounded F32 export explicitly locked to those source datasets; full request URL and SHA-256 are pinned in generated data. The regional panorama is another actual public 3DEP crop at 100 m output resolution.
- Source geographic anchor 60.875 N, -145.5191667 W, corresponding to supplied 60°52'30"N 145°31'09"W. The 5m DEM value there is ~2079 m. Nearby high crest in the same connected mountain, approximately 234 m northwest, measures ~2196 m. The fictional game begins at that sampled crest, not at the approximate coordinate. The coordinate and course are not official route identification or advice.
- The [Pontoon Peak descent account by Holly Walker](https://www.hollywalker.ca/pontoon-peak-chugach-range-ak-2013/) reports about 3800 ft of vertical and a 58 degree pitch near the top in the actual mountain region. These observations motivated the course's steep character, not its exact line. The [Fifty project](https://skithefifty.com/pontoon-peak) describes the Southeast Ridge's serious exposed terrain.

From the repository root, using Python with `numpy`, `Pillow` and `requests`:

```
python apps/alpine-rush/scripts/prepare-alaska-dem.py --cache <local DEM cache folder>
```

The script downloads two bounded public GeoTIFF crops if not cached, verifies their actual GeoTIFF pixel size, geographic origin, dimensions and numeric elevation validity, then writes compact `src/alaska-dem-data.js`. The generated artifact is approximately 1.97 MB before bundler compression. Source TIFFs are not distributed. The exact HTTP export responses are hashed because the remote elevation service can change over time.

## Terrain fidelity and game routes

- The source 5 m fine crop spans 7 km square. The bundled local grid retains the exact native 5 m sample lattice over the course and surrounding mountain, rather than a decimated 10 m grid. The regional 100 m grid spans about 40 km square. Both use a local metric equirectangular projection and quarter-meter vertical quantization (maximum 0.125 m source sample error).
- The 1.950 km horizontal native ridge reference follows the native south crest, crosses an actual uphill saddle, and doglegs southwest to the lower ridge saddle. Actual start elevation ~2196 m, raw finish ~1672 m, drop ~524 m (1721 ft); vertical scale is **1.0**. The horizontal guide has more than 90% of its sampled stations above both nearby flanks. The former east-bowl waypoints are retained as geographic reference in the prep script, not as a groomed course. Raw steep longitudinal/cross-slope pitches remain visible and affect physics. There is no smoothed center profile, longitudinal-grade clamp, cross-slope cap, artificial ski ribbon, or compressed vertical scale.
- The shared `alaskaWorldHeight(x,z,course)` and `alaskaHeight(course,x,d)` sample the same native surface at corresponding world coordinates. The coarse panorama transitions outside the fine crop, well away from the active course.
- The route profile chooses gates and traverse line independently of topography, using actual source morphology and tested ski physics. Pontoon Lower Ridge is a fictional extreme south/SW ridge challenge, **not** a verified real-world ski descent. The timed section starts at distance 600 m (1919 m elevation) and finishes at 1680 m (1817 m), a 1.080 km snow-supported ridge segment with 13 gates. The full native source terrain is preserved; the summit approach and final solid-rock band are no longer timed ski sections. Solid exposed rock interrupts skiing at first ski-footprint contact rather than acting merely as friction. The race retains two skier-triggered loose-snow sluffs and terrain-supported protruding rocks; it has no artificial glacial fissures on the rocky crest. The source is bare-earth elevation data, not a snow/ice/surface-condition survey. Any individual sub-grid crevasse cut, snow sluff, rock protrusion or surface appearance is a gameplay interpretation, not a surveyed obstacle or real-world safety assessment.

## Three additional fixed Chugach courses

Each course has its own verified 5 m USGS 3DEP source crop and separate 100 m regional grid. Unlike seed-generated or horizontally translated copies, these are independent geographic locations with substantially different elevation profiles. All are fictional game routes, not recorded itineraries or practical guidance.

| Course | Horizontal reference length | Start raw DEM | Finish raw DEM | Unscaled descent |
|---|---:|---:|---:|---:|
| Pontoon Peak - Lower Ridge (timed) | 1.080 km | 1919 m | 1817 m | 102 m |
| Sphinx | 2.352 km | 1962 m | 1112 m | 850 m |
| Mount Dimond | 3.666 km | 2188 m | 896 m | 1293 m |
| Worthington Glacier | 5.325 km | 1889 m | 783 m | 1107 m |

- **Sphinx:** source anchor 60°40'00"N 145°04'13"W, actual 2012 USGS IfSAR CopperRiver C286/C285 mosaic (2014 publication, catalog IDs 6806/8048/8171/8242). Starts at the nearby sampled exposed crest (1962 m), descends the steep southern face, opens into the lower glacial terrain. The [Fifty Sphinx account](https://skithefifty.com/sphinx) describes a sustained steep face and the funneling geometry inspiring this gameplay. Raw center-reference downhill grade reaches ~2.53; measured headwall features near d150, d695 and d875; lower glacier gameplay zone d1250–2100.
- **Mount Dimond:** source anchor 61°09'42"N 145°29'53"W, 2012 USGS NRCS-C256 IfSAR mosaic (catalog IDs 6304/8273). Starts near the sampled 2188 m crest and follows the actual western valley rather than the original unsafe side-hill race reference into lower open terrain. The [Chugach Mountain Institute's Dimond-area account](https://chugachsnow.org/diamond-area-aka-mt-dimond-stairway-gun-barrels-promised-land/) describes the local steep chutes and couloirs. The fictional descent is not an actual heli landing itinerary. Raw center-reference downhill grade reaches ~1.54; no designated glacier gameplay zone.
- **Worthington Glacier:** source anchor from [USGS GNIS Worthington Glacier](https://edits.nationalmap.gov/apps/gaz-domestic/public/summary/1412276), 61°10'03"N 145°47'05"W; 2012 USGS NRCS-C256 5 m IfSAR mosaic (catalog IDs 6304/8273). The fictional route starts at the sampled upper glacier region west of the named geographic anchor, follows the actual eastern-directed glacial valley and finishes above the terminus area. The [Alaska DNR recreation site](https://dnr.alaska.gov/parks/aspunits/kenai/worthglsrs.htm) is the real named geographic reference. Because glaciers move and retreat, no claim is made about current ice conditions or real helicopter use. Raw center-reference downhill grade reaches ~1.22, with broad rolling icefall topography and gameplay glacier zone d800–4900.

The additional courses use the same unscaled 5 m terrain. Every local cell is the corresponding pinned source sample, not a resampled or flattened race surface; route knots retain actual source elevation. Native sensed relief is preserved over the whole local mountain, and the coarse backdrop is only a peripheral visual transition. The source preprocessor verifies the GeoTIFF georeference, numeric validity and exact pinned SHA-256 of each fine and regional source. Source TIFFs are not distributed. Native encoded-grid fixtures in `alaska-dem.test.js` and `alaska-extra-dem.test.js` pin the actual local 5 m crops and assert raw-sampler parity at all sampled lateral offsets rather than only beyond a corridor.

Regenerate the additional terrain assets:

```
python apps/alpine-rush/scripts/prepare-alaska-additional-dem.py --cache <local DEM cache folder>
```

This writes three separately loadable generated modules, one for each new course (roughly 1.53 MB / 1.84 MB / 1.91 MB before compression) and a tiny generated route-length metadata module. Each module pins its public source request URLs and downloaded SHA-256s. Additional courses are loaded on demand: `await preloadAlaskaRoute(id)` then `createAlaskaDEMConfig(id)` synchronously. `alaskaRouteReady(id)` exposes readiness, and `ALASKA_ROUTE_LENGTHS` contains lightweight static metadata. The default Pontoon data remains eagerly available. World sampling accepts the actual course or route config, e.g. `alaskaWorldHeight(x,z,course.dem)`; regional and local collision/render terrain thus select the same geographic data.
