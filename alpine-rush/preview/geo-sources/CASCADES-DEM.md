# Cascade mountain terrain

Mount Bachelor (62/63), Mount Baker Ski Area (72/73), and Mount Hood (74/75) use the **USGS National Map 3DEP Elevation ImageServer** public-domain seamless best-available elevation source, not a recreation of a trail-map illustration. The preparation script requests georeferenced float32 TIFFs with exact stated pixel-centre spacing; source downloads are SHA-256 checked and converted to quarter-metre signed integer heights. Regional context is sampled at 120 m and the local terrain at 5 m (Bachelor/Hood) or 4 m (Baker). These are the **game raster spacings**, not a claim that every component of the seamless mosaic was originally captured at that resolution. Coordinate axes are local metres, east and south, with real 1:1 horizontal and vertical scale. No terrain corridor is smoothed or repainted for a run.

The USGS image-service catalog queried at each principal launch (5 m pixel size) includes 1/9-arc-second data at Bachelor (Deschutes 2011, item 9371) and Hood (Portland 2008, item 9889), and 1 m Mt Baker 2015 (item 38764) / Western North 2016 (item 137667) at the Baker ski area. All primary records show NAVD88 vertical datum. Thus higher-resolution native source is available at the queried locations, but the delivered map intentionally uses the measured 4–5 m output raster for coherent whole-mountain coverage and memory. The seamless service was not explicitly locked to one catalog source ID; these point queries establish coverage rather than certifying the selected acquisition for every pixel.
Reproduce the terrain and compact pinned OSM references:

```powershell
python scripts/prepare-cascades-dem.py bachelor --cache <existing-cache>
python scripts/prepare-cascades-dem.py baker --cache <existing-cache>
python scripts/prepare-cascades-dem.py hood --cache <existing-cache>
```

Requirements: Python, requests, NumPy and Pillow. The script regenerates from pinned TIFF hashes and the corresponding `scripts/cascade-*-sites.json` metadata. Exact request URLs, bounds, checksums, coordinate frames, source route way IDs and projected line geometry are retained in each generated module. OSM ski/lift references and woodland polygons were obtained using the OSM map API (ODbL, © OpenStreetMap contributors); snapshot source URL and original XML SHA are recorded. These references are independent of the terrain mesh. Seasonal snow/rock classes, sparse woodland trees, and game checkpoints are game systems; this is not outdoor skiing or navigation guidance.

## Mount Bachelor

Official [mountain activities](https://www.mtbachelor.com/events-activities/top-things-to-do/?page=2) and [mountain statistics](https://www.mtbachelor.com/the-mountain/resort-policies-safety/mountain-stats/) describe 360° summit skiing and Northwest/Cloudchaser catchlines. The measured 6.8 × 7 km local DEM covers the full volcanic cone, highest mapped point 2764.5 m near x−35/z−35. The timed route descends from a northwest summit shoulder (2742 m) through the northwest bowl toward the actual Northwest Express valley (finish-centre 1748 m). Four separate freeride launches and destination regions offer northwest, northeast, east, and south aspects, including the mapped Cloudchaser catchline. Only individually verified heading/destination combinations are enabled; the south bowl runout is a fictional free-ski finish, not a lift station.

## Mount Baker Ski Area

The [official trail map](https://www.mtbaker.us/the-mountain/trail-map/) and [Banked Slalom spectator information](https://lbs.mtbaker.us/2274-2/) identify the real Natural Halfpipe bordering Sam's Ridge. OSM way [1012899441](https://www.openstreetmap.org/way/1012899441) locates the actual halfpipe from x220/z817 (1490 m) through its curved channel to x498/z500 (1353 m). The timed version follows it and a genuine mapped Nosedive/runout line toward the Raven Hut approach (finish-centre 1117 m), not an exact historic banked-slalom gate course. The alternative White Salmon launch and two geographically separate lower destinations share the same DEM.

## Mount Hood

The measured summit is approximately 3427 m near x0/z10. The timed launch is a nearby high south crest x−49/z50 at 3394 m rather than the exact summit pinnacle. The official [Timberline trail map and mountain guides](https://timberlinelodge.com/mountain/trail-map/) establish Palmer Snowfield/Magic Mile and the Timberline base. OSM [South Side Climbing Route](https://www.openstreetmap.org/way/1378207233), [Palmer chair](https://www.openstreetmap.org/way/44164310) and [Magic Mile](https://www.openstreetmap.org/way/5282193) locate the main geography. The straight mapped upper climbing way crosses exposed rock under the game classifier, so a snow-connected natural 6 m path search found a nearby viable route (actual rock and DEM untouched). It joins Palmer (2583 m), then Magic Mile and the finish near the actual lodge/lift base (1804 m). Alternate Palmer launch and east-side lodge finish provide four tested pairs. Upper crest travel is substantially more demanding than the lower ski area.

## Physics validation

`node --test tests/cascades.test.js` executes actual 60 Hz basic and advanced controls for all twelve enabled free launch/finish pairs and three timed courses, verifying all mandatory checkpoints, no DNF, and destination arrival. It does not teleport or edit player state during the run. Test paths guide ordinary steering/brake input only; they are not in-game prescribed lines. Example basic timed measured trajectories, 30 m sourced-elevation intervals:

| Map | Horizontal trajectory | Downward elevation | Upward elevation | Longest shallow/uphill stretch |
|---|---:|---:|---:|---:|
| Bachelor | 2935 m | 976 m | 0 m | 30 m |
| Baker | 1324 m | 361 m | 0 m | 0 m |
| Hood | 5127 m | 1571 m | 5 m | 60 m |

All runs pass both modes. Conservative Hood test pace targets 8 m/s on the upper crest and 13 m/s after the Palmer approach; steering speed remains player controlled. No claim is made that these fictional game lines reproduce a real descent or current snow conditions.
