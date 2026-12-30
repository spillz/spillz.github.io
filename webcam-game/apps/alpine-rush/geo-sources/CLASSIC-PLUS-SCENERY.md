# Classic+ distant scenery

Classic+ is a fictional daily mountain range. Its playable 5 km square,
ski routes, material atlas, collision geometry and scores are generated
independently. The distant, nonplayable scenery adapts actual mountain
relief patterns to give its fictional surroundings connected ridges,
glacial valleys and natural crags rather than stand-alone synthetic peaks.

The compact scenery templates are derived from the project's existing
pinned elevation data; no photographs or live map services are used.

- Haines: USGS The National Map 3DEP Alaska IfSAR, 2012 acquisition,
  public U.S. Government elevation data. 221 × 221 native 100 m regional
  samples, local origin (−11000, −11000).
- Chugach/Pontoon: USGS National Map 3DEP Alaska IfSAR, native source 5 m,
  2012 acquisition / 2014 publication, public U.S. Government elevation
  data. 221 × 221 native 100 m regional samples, local origin
  (−11020, −10980).
- Fine crag relief: Source: Federal Office of Topography swisstopo
  (© swisstopo), swissALTI3D 2 m, 2024 acquisition.
  The existing native regional 20 m elevation grid supplies
  129 × 129 samples at 40 m spacing, local origin (−2560, −2560).
  Subtract the centered 25 × 25 sample mean (approximately 1 km) and clamp the signed relief
  residual to ±280 m.
  [swisstopo terms of use](https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices).

The USGS and swisstopo datasets, preparation details and source links
are listed in [ALASKA-DEM.md](ALASKA-DEM.md),
[HAINES_FREERIDE_DEM.md](HAINES_FREERIDE_DEM.md) and
[BEC-ASPECTS-DEM.md](BEC-ASPECTS-DEM.md).
The derived fields are quarter-metre signed integer samples, with
row-delta encoding for the larger templates.
They are reoriented and adjusted per daily seed to form fictional
scenery, not an accurate reconstruction of these named mountains.
The reproducible local conversion script is
`scripts/prepare-classic-plus-apron.mjs` in the Alpine Rush app.
