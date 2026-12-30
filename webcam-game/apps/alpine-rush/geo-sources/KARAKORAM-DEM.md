# K2 and Broad Peak terrain

Both mountains share the same real Karakoram elevation raster and coordinate frame. Course and freeride variants do not carve or smooth a racing corridor. The fixed, fictional game lines are not recorded GPS tracks or real-world ski advice.

- Source: Copernicus GLO-30 DSM, native 1 arc-second latitude/longitude at these latitudes, reprojected to a 30 m local metric raster and 180 m regional raster. Two COGs from the [public AWS dataset](https://registry.opendata.aws/copernicus-dem/) are recorded with SHA-256 in the generated module. Their actual native dimensions are 3600 × 3600 and pixel spacing 1 arc-second.
- Origin: K2 reference 35.88250°N, 76.51333°E; east/south metres in local equirectangular projection. The sampled local DSM crest is (-60,210), 8570 m. Broad Peak's sampled crest is (4710,7740), 7984 m, near the geographic summit coordinate. These are raster elevations, not corrections to surveyed 8611 m and 8051 m peaks.
- K2: south/southeast face, Godwin-Austen glacier basin (5169 m), alternate south shoulder (7977 m) and south basin (5596 m). Broad Peak: west face, Godwin-Austen glacier basin (5010 m), alternate west shoulder (7077 m) and western basin (5587 m). Both timed modes have five broad ordered checkpoint circles on an actual playable line; freeride has two high-point starts and two finishes with all four combinations verified.
- Inspired by the actual 2018 K2 and 2015 Broad Peak ski descents of Andrzej Bargiel ([American Alpine Club account](https://americanalpineclub.org/publications/aaj/k2-on-skis/), [Bargiel's K2 project](https://andrzejbargiel.com/en/k2/)). No exact historical descent is recreated; the region and descent direction are geographic inspiration.
- A deterministic native-surface shelf scan identified 55 K2 and 26 Broad Peak separated candidate clusters. Of tested candidates, 21 bounded 1.4 m snow lips support actual both-control takeoff and landing in the game. Four small synthetic crevasses lie on measured lower glacial slopes and are oriented across local flow; they are not surveyed cracks. All features share world coordinates, render and collision. Native 30 m imagery cannot resolve those small snow/ice details.

## Reproduction and validation

Run from the Alpine Rush app directory with Python, NumPy, Pillow and requests installed:

```sh
python scripts/prepare-karakoram-dem.py
node --test tests/karakoram.test.js
```

The generator downloads the source COGs to a local cache and uses their unmodified elevations, with a feather at the fine raster perimeter. It reads the pinned gameplay feature list from scripts/karakoram-features.json. It optionally creates a geographic contour overview when matplotlib is available. The actual regression follows conservative speed-controlled input trajectories through both timed courses and every enabled freeride pair, proving arrival and required checkpoints without a physics bypass. Both game inputs are tested; paths are not real ski instructions.

Credit: produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved. The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30. [License](https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf).
