# Parsenn – Küblis elevation and route sources

This fixed mapped course represents the historic Swiss descent from the
Weissfluhgipfel ski-piste start to Küblis, not a surveyed reconstruction of
any single historical Derby year's timing gates.

* **Actual game line:** about 12.7 km, from approximately 2,821 m to 810 m;
  the ski-piste start is below the 2,844 m summit. The route retains the
  real winding mountain and lower forest-road geography, through the
  Parsennfurgga/Kreuzweg region and Schifer.
* **Documented reference:** [Davos Klosters Nostalgia Run](https://www.davosklostersmountains.ch/en/mountains/winter/winter-activities/skiing-snowboarding/nostalgierun),
  [official route-map PDF](https://www.davosklostersmountains.ch/archiv/dkm/dokumente/nostalgie_run/nostalgie_run_quiz_de.pdf)
  identifies pistes 1, 17, 24 and 56. Switzerland Tourism describes a
  [12 km, 2,000 vertical-metre descent](https://www.myswitzerland.com/de/erlebnisse/parsennabfahrt/).
  The historical [Parsenn Derby history](https://www.davos.ch/en/information/portrait-image/storybook/parsenn-derby)
  describes different starts/finishes over time and a roughly 13 km route.
* **Native heights:** © Federal Office of Topography swisstopo,
  [swissALTI3D](https://www.swisstopo.admin.ch/en/height-model-swissalti3d),
  2023 native 2 m pixel-centre elevations, with no horizontal upsampling or
  vertical scaling. Source cells are quarter-metre encoded. Native detail
  uses 145 non-overlapping 250 m blocks near the course rather than all
  source squares, plus Swiss [swissALTIRegio](https://www.swisstopo.admin.ch/en/height-model-swissaltiregio)
  10 m source cells subsampled to 50 m for regional panorama. Both datasets
  are in Swiss LV95 EPSG:2056, LN02 EPSG:5728. Source URLs and SHA-256 hashes
  are pinned in scripts/parsenn-swisstopo-tiles.json. Data use and
  attribution: [swisstopo free geodata terms](https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices).
* **Route and forests:** © OpenStreetMap contributors, [ODbL 1.0](https://www.openstreetmap.org/copyright).
  The pinned scripts/parsenn-osm-route.json extracts 8 route ways
  (49179440, 29257592, 49179378, 103676632, 122579225, 1110052670,
  1110052668, 478618025) as ordered LV95 nodes and mapped woodland polygons.
  OpenStreetMap is not a timing survey. The map gap from Kreuzweg to #24 is
  joined in the mapped ski area; the Schifer lift-station turnaround is
  avoided by joining the actual connecting #56 piste. A smooth horizontal
  5m navigation line and curvature-limited course width preserve switchbacks
  while avoiding overlapped coordinates. **Terrain is not groomed or
  slope-clamped by the generator.** The actual path is naturally a groomed
  or marked ski run, unlike ungroomed experimental/free-ski courses.
* **Bridges:** actual OSM highway bridge ways 397690979, 397690981 and
  1110052671 cross streams in the lower run. Since the bare-earth DTM
  omits bridge decks, separate inferred 6m-wide deck/short approach surfaces
  connect measured bank elevations above the unchanged underlying terrain.
  The width and deck ramps are gameplay reconstructions, not surveyed
  engineering measurements. Other woodland vegetation is generated within
  mapped forest areas, not exact individually surveyed trees. Gate locations
  are fictional race guidance, not actual Derby gate records. Lower Schifer–Küblis gates fit
  native forest-road post footprints (3.8–5.8 m), independent of the upper alpine gates;
  one unsupported switchback station is omitted, and bridge spans remain clear.

## Reproduce

From apps/alpine-rush, install Python 3 dependencies numpy, Pillow, requests,
then run:

    python scripts/prepare-mapped-parsenn-dem.py --cache PATH_TO_TILE_CACHE

The script checks all hashes before producing src/mapped-race-parsenn-data.js.
No live OSM API call is necessary for a reproducible build. Run the route and
bridge regression tests from the repository root:

    node --test apps/alpine-rush/tests/mapped-race-parsenn.test.js

The full production SkiGame Basic and Advanced controller-input regression
takes a conservative ~21-minute game-time route through all 118 gates with
actual collision/terrain, rather than teleporting the simulation or skipping
the lower forest section.


