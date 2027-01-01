# Portillo (Chile) — geographic terrain

Alpine Rush's fictional west-side descents overlook the real Laguna del Inca and
the high Andes. [Ski Portillo's official backcountry description](https://skiportillo.com/en/our-mountain/downhill-skiing-experiences/backcountry-skiing-in-chile/)
describes steep couloirs, bowls, long traverses and avalanche terrain. The resort
is [above treeline](https://skiportillo.com/en/our-mountain/portillo-snow-forecast-conditions/);
no forest is generated. Neither game variant claims to recreate the exact Super C
or any other named historical descent, indicate safe slopes, or model live snow.

## Source and reproducibility

[Copernicus GLO-30](https://registry.opendata.aws/copernicus-dem/) public COG
tile S33 W071, SHA256 `dd4f091f88edef2389204482a792b3c2ad47333e37bad941d29b119744ab75a0`.
Script `python scripts/prepare-portillo-dem.py` downloads and verifies this tile,
then samples a local metric projection centered at 32.83504° S, 70.129° W.
The fine raster is 30m in metric horizontal spacing, with the 150m regional
raster extending north to show actual distant peaks including the Aconcagua
region. Bilinear source samples are rounded to quarter-metres; there is
no changed height scale, artificial course grading or painted snow path.
The shared seasonal snow/rock model is gameplay interpretation, not an observed
snow-cover survey. Native 30m sampling cannot support an assertion of local
cornice/fissure details, so none have been fabricated.

Produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence
and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA;
all rights reserved. The organisations in charge of the Copernicus programme by
law or by delegation do not incur any liability for any use of the Copernicus
WorldDEM-30. [Licence, Article 6](https://docs.sentinel-hub.com/api/latest/static/files/data/dem/resources/license/License-COPDEM-30.pdf).

The Laguna del Inca shoreline is generated from the source DEM's 1,563 four-connected, exactly 2,828.5 m hydroflattened native water pixels. This is an approximate native-pixel water footprint, not a survey or live winter water/ice extent. A distinct blue surface overlays the unchanged source terrain. No independently licensed hydrology data or artificial height changes are used.

## Game variants and verification

Timed south shoulder: actual launch 3864m, finish 3037.5m, direct horizontal
distance 1399m and 826.5m descent, three broad checkpoints. Two different
control-only lines complete in about 108–109s (both Basic and Advanced).
The north bowl launch at 3945.5m to north apron 3210.5m is also independently
playable (56s). The south shoulder can reach the lower south apron 2948.25m
(72s). All three offered freeride pairs and both timed lines were run through
game physics; rejected rock-obstructed cross-ridge pairings are filtered rather
than changing the native terrain or reducing rock collision. The narrower
timed test line demonstrably crashes on rock. See `tests/portillo-game.test.js`.
