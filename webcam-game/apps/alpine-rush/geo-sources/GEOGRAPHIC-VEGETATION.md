# Geographic vegetation

Do not infer forest simply because a course is called a mountain, or put
conifers on glaciers. Source-classified woodland is used only where the
skiable geography supports it. Individual trees, sizes and species
interpretations are generated, not surveyed.

Mount Dimond (19) contains actual classified woodland in its lower,
sheltered descent. The official [USGS/MRLC NLCD 2016 Alaska land-cover
dataset](https://www.mrlc.gov/data/nlcd-2016-land-cover-alaska), public US
government data, identifies deciduous (41) and evergreen (42) stands.
[Chugach Mountain Institute's Thompson Pass guide](https://chugachsnow.org/backcountry-skiing-splitboarding-thompson-pass-alaska/)
also describes tree skiing in the Diamond area. The source crop and actual
returned GeoTIFF affine, URLs and SHA-256 are pinned in
scripts/geographic-vegetation-sources.json. This source 30m dataset is
reprojected by WCS; the returned output cells are about 41.6m east-west
and 34.9m north-south. The game preserves the returned affine rather than
assuming the requested nominal spacing. Only forest-class cells are packed
into a 3.5 KB source module.

83 sparse deterministic tree instances, 55 within the actual course
bounds and 28 nearby, are generated during course setup. The lower forest
section starts at approximately 3.19 km into the course and spans actual
terrain elevations 889–1,038m. Land-cover neighbours, slope, elevation,
existing rocks, gate footprints and the proven navigable route are checked;
actual trunk collision matches the rendered tree instance. A plausible
spruce/birch interpretation reflects the mapped evergreen/deciduous
categories, not surveyed species. No terrain edits.

The source audit found no reachable forest pixels in the Pontoon Ridge,
Pontoon Freeride, Sphinx or Worthington Glacier course footprints. Haines has
a few isolated deciduous-class pixels on a high far-corner fringe, not
enough evidence of actual tree stands: it remains alpine and unwooded.
Everest and Bec also remain treeless in their high exposed geographic play
areas. Existing mapped European woodland is handled separately.

To regenerate the pinned source crop from the repository root:

    python apps/alpine-rush/scripts/prepare-geographic-vegetation.py --cache PATH_TO_TILE_CACHE

The script requires numpy, Pillow, and requests and rejects changed source
bytes or affine. Run:

    node --test apps/alpine-rush/tests/geographic-vegetation.test.js

The test checks the actual forest source class under every tree, physical
trunk collision, deterministic bounded placement and full production
Basic/Advanced Mount Dimond runs with and without the forest. The same
ordinary player inputs finish both versions with identical timing and
flight metrics, so source woodland does not block the validated line.

## Woodland density and rendering

Where geographic source woodland polygons are available, deterministic tree placement now retains the original sparse trees and fills measured stands with additional rooted trees, up to 4,500 per course. The density is bounded by source extent, holes/clearings, elevation, grade, spacing and start/finish/control clearance, not a target that forces trees onto open terrain. Mapped downhill races keep the prepared piste clear, including nearby switchback segments. Individual stem positions remain a game interpretation of mapped woodland or raster-derived canopy, not an inventory of actual tree stems. Courses with no source woodland are not artificially forested; the existing La Grave ecological approximation and lower Dimond land-cover placement retain their separate documented rules.

Forest detail in the Display menu changes rendering only. Nearby trees have their original collision-aligned trunk and canopy geometry. More distant stands use simplified instanced geometry with limited nearby shadows; Low shortens the distances while High extends them. All options retain the same physical trees and collision, and physical density changes use a separate score layout identity while reusing unchanged terrain/material assets.
