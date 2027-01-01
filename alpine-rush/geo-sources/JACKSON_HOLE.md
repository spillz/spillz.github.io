# Jackson Hole — Corbet's Couloir and Tensleep Bowl

The real cliffs, narrow couloir and bowl are geographically modeled, not
procedurally graded. These are fictional winter gameplay routes, not route
guidance or an assertion of actual skiability. Jackson Hole Mountain Resort's
[Kings & Queens course preview](https://www.jacksonhole.com/blog/kings-queens-corbets-2022-course-preview)
describes the hardened cornice, air-drop versus goat-path entry, rock walls and
Tensleep Bowl beneath. Its [ski-patrol article](https://www.jacksonhole.com/blog/sizing-up-corbets-for-kings-and-queens)
describes the approximately 40-degree descent.

## Elevation and woodland

`python scripts/prepare-jackson-hole-dem.py` fetches and verifies a public USGS
3DEP ImageServer seamless best-available source crop. Published 1m projects
WY_North_Converse_2020_D20 and WY_GrandTetonElkRefuge_2014 cover the actual cliff
site, but individually locked regional exports had incomplete west-side coverage.
The complete official seamless mosaic is sampled at 2m, and true distant terrain
is sampled at 120m. No holes are filled by this project and no terrain heights,
slopes or vertical scale are changed. Coordinates use a local metric frame at
43.59638° N, 110.86986° W. Source hashes pinned in the script and module:

- Fine 4551586336e21cf7319f47e660481e6a5250a02c6af7f87892adf3c8e2670dd3
- Regional 88db80c058b4fd085ef6a4ad0251a0cdb2de85889e1d078c5593f796cfd716f8

[USGS 3DEP](https://www.usgs.gov/3d-elevation-program/about-3dep-products-services)
terrain is public domain. Source raster is 2m sampled native relief; the actual
entry drops approximately 9m between x108 and x112 across z48. An explicit
fictional local 1.4m snow accumulation at the measured crest supplies a
cornice shape; it does not repaint the rock face or grade a route.

The public [OpenStreetMap Corbet's piste](https://www.openstreetmap.org/way/882553696)
and Tensleep reference lines establish actual geographic anchors. Pinned raw JSON
snapshots are in scripts/; geometry © OpenStreetMap contributors, ODbL
([attribution and licence](https://www.openstreetmap.org/copyright)).
24 mapped woodland polygons intersect play bounds and provide 40 deterministic
individual tree colliders (fictional individual tree locations within sourced
stands). No arbitrary tree scatter along the upper cliff.

## Validated gameplay

Timed: actual cornice 3129m to lower East Face 2629.25m, 499.75m drop,
1088.6m direct horizontal separation, 1168.4m via three broad control centers,
1270.6m actual measured pilot path. Basic/Advanced both finish in about 115s,
three ballistic flights with total ~2.75s air. The actual cornice entry has
~0.73s air and 2.84m clearance; alternate entry lines have materially
different airborne height. The goat-path approach has the smaller entry drop;
an alternate Tensleep Bowl start bypasses the cliff. All 3×3 start/finish
combinations complete in both modes, with times roughly 18–115s.
Measured pilot profile has ~12.65m ascent, no near-flat 30m segments, maximum
shallow stretch 30m/7.3s. The lower guide is an offline deterministic
grade/rock/turn-cost search through native terrain; the direct unsafe line
fails on rock. The guide is only a test control pilot, not used in gameplay.

Regression: `node --test tests/jackson-hole-game.test.js`.
