# Patagonia mountain terrain

The Tronador and Monte San Valentin timed checkpoint courses and freeride
variants use actual Copernicus GLO-30 digital surface model (DSM) tiles. Each
mountain stores **one** 30 m projected detail grid and one 150 m surrounding
grid shared between both game modes. Coordinates are metres east/south
relative to the listed geographic origin; elevation is encoded at 0.25 m
increments after bilinear source sampling, without vertical compression,
grading, groomed ribbons or terrain reshaping. The source cells are one arc
second (approximately 23 x 31 m at Tronador and 21 x 31 m at San Valentin).

## Source and license

Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus
Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European
Union and ESA; all rights reserved. The organisations in charge of the
Copernicus programme by law or by delegation do not incur any liability for
any use of the Copernicus WorldDEM-30.

- [Copernicus DEM](https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM)
- [GLO-30 free and open license](https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf)
- Source COG URLs and SHA-256 checksums are pinned in
  `scripts/prepare-patagonia-dem.py` and emitted in each geographic module.
  The original source TIFFs are not committed.

Rebuild with Python, NumPy, Pillow and requests:

```
python scripts/prepare-patagonia-dem.py --cache /path/to/tile-cache
```

Use `--mountain tronador` or `--mountain san-valentin` to regenerate a single
region. With unchanged source hashes, the encoded grids and markers are
deterministic. `scripts/patagonia-dem-sites.json` records projection,
bounds, shared feature coordinates and the fictional game checkpoint/start/
finish positions. Terrain detail continues beyond the full playable rectangle
before blending into the surrounding 150 m grid.

## Geographic references and fictional gameplay

**Cerro Tronador**: origin 41.160833° S, 71.88750° W. The Argentine summit
(Pico Argentino) is east of the highest International peak. Actual ski tours
are documented by [Top Mountain Guides](https://topmountainguides.com/tronador-ski/)
and the [Bariloche tourism authority](https://barilocheturismo.gob.ar/en/otto-meiling-hut).
The timed game route descends from the snowy southeast shoulder, below the Argentine
summit, southward into a continuous glacier runout (2.82 km, 843 m drop). It replaces
the previous eastward glacial-bench traverse, which involved a long near-flat section.
Input-only pilots in both modes follow the raw terrain with zero uphill and near-flat
segments at 30 m sampling; the new south-glacier destination is also selectable in
freeride, retaining the earlier upper and southern basin choices. It does not reproduce
guide tracks, the lower forest approach or the north-face route. Play finishes above 2100 m,
rather than making glaciers and woodland below the playable area skiable.

**Monte San Valentin**: origin 46.595° S, 73.345833° W. The [American Alpine
Journal's account of the 2020 south-face ski descent](https://publications.americanalpineclub.org/articles/13201215766)
documents a substantially larger descent including a rappel. The revised timed game starts on the native east summit shoulder at 4015.75 m,
just 3.5 m below the highest sampled 4019.25 m grid peak, and follows three broad
controls to the upper snow terrace at 3637 m (637 m via controls, 379 m drop). Both
actual steering/braking pilots complete in about 37 s with no sampled uphill/near-flat
terrain. The literal highest cell and an extended southward line fail game collision
on genuine exposed rock; the course deliberately stops before the severe cliff band.
The earlier lower southwest terrace (3336.75 m) to glacier basin (2831.75 m), and its
alternate lower launch and finish, remain separate freeride choices with upper/lower
cross-pairs disabled. The 2020 expedition described roughly 1300 m of skiing and a 60 m
rappel, not a continuous ski route that this game claims to reproduce. No cliff is
modified or rappel simulated.

The snow/ice/rock classification is a game interpretation of terrain slope
and curvature, not a satellite-derived current snow map. The small shared
procedural snow lips are located at convex downhill breaks in the source DEM:
Tronador (1480,1560) measured directional grade -0.20 to -0.60, and
(3040,1260) -0.33 to -0.58; San Valentin (-20,1800) -0.43 to -0.73 and
(-440,1650) -0.37 to -0.63. The game adds approximately 1.05-1.15 m of local
wind-shaped snow to these breaks for visual and physical expression at
sub-grid scale. The source elevation grids remain unchanged. These are not
surveyed snowdrifts. Narrow crevasses cannot be located reliably in the
source resolution, so no imaginary fissure has been labeled as real.

All lines, launch points, control zones and finish zones are fictional
gameplay, not navigation, safety advice, or a claim to recreate a real
historical route.
