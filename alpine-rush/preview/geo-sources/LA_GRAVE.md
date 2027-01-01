# La Grave Derby terrain and event geometry

An independently developed game interpretation of the Derby de la Meije on actual terrain, not the official race track, a navigation aid, or a safe real-world ski line. The event permits competitors to choose their own routes between a common start, compulsory Ruillans pass, and a finish below 2,000 m (its position varies with snow). The game fixes a finish in the Chal Vachère meadow and uses a 70 m checkpoint and finish disk. Race timing is not distance-compressed. No gate sequence, line assist or flattened path is imposed. Snow, ice, rock protrusions and vegetation are gameplay interpretations rather than observed winter conditions.

## Terrain provenance

- [IGN RGE ALTI® product](https://www.data.gouv.fr/datasets/rge-alti-r), a real digital terrain model in Lambert-93 metres (EPSG:2154), vertical datum NGF-IGN69. Source: IGN, RGE ALTI®; [Licence Ouverte / Open Licence 2.0 (Etalab)](https://www.etalab.gouv.fr/licence-ouverte-open-licence/).
- [Public range-readable COG mirror](https://huggingface.co/datasets/OneAvailableUsername/worldcog/tree/c4e9251ec229f48a723ce2f4193f0dca821ccc01), 5 m native grid, compression vertical tolerance 0.01 m as documented by the mirror provider; the particular underlying national tile acquisition dates are not asserted. The source revision is pinned; the script verifies SHA-256 of both quantized output grids. This downloads only range windows, not the whole 28 GB file.
- `scripts/prepare-la-grave-dem.py --cache <directory>` builds `src/freeride-la-grave-dem-data.js`. Requires Python, NumPy and Rasterio for preprocessing only; the browser does not fetch elevation tiles. Play terrain samples real source pixel centres at 10 m (exact decimation from native 5 m); regional panorama 100 m, bilinear overview sampling. Quarter-metre signed elevations, no vertical exaggeration. The playing rectangle is inside a 200 m fine-source buffer; the regional source covers 36 × 36 km.
- Compared with all 5 m native samples within the fine crop, interpolated 10 m heights have median absolute error 0.04 m, 95th percentile 0.48 m, 99th 1.10 m, worst case 32.95 m on isolated steep source cliffs. Along test lines ±20 m the p95 is 0.36 m and p99 0.70 m. Both visible geometry and physics use the same source field. No terrain was modified to fit candidate ski lines.
- World +x is Lambert-93 grid east, +z grid south, local origin E955725 N6438355. Grid north is approximately true north here (difference about 2–3°). Real horizontal distances remain in projected metres.

## Event and geographic anchors

The [official Hautes Vallées event entry](https://www.hautesvallees.com/la-grave/en/fete-et-manifestation/derby-de-la-meije-at-la-grave-la-grave/) gives the original event's start at 3,550 m on the Dôme, mandatory 3,200 m Ruillans pass, and a snowfall-dependent finish below 2,000 m. The real race is approximately 9 km depending on competitors' chosen lines; the game's direct geographic endpoints are around 6.27 km apart with alternate lines on the native terrain.

| Landmark | WGS84 approx. | Game elevation | Provenance |
| --- | --- | ---: | --- |
| Dôme de la Lauze | 44.9971 N, 6.2460 E | 3,549.75 m | [Mapped peak](https://mapcarta.com/N582067054), snapped to native grid origin; real start altitude matches organiser |
| Col des Ruillans | 45.0098 N, 6.2634 E | 3,198.82 m | [Mapped saddle](https://mapcarta.com/N2589470639) and compulsory event passage |
| Chal Vachère | 45.03181 N, 6.30884 E | 1,942.19 m | [Mapped meadow](https://mapcarta.com/fr/W42265358), a plausible fixed finish meeting the event's altitude constraint; not an exact surveyed event gate |

Map landmark references originate from OpenStreetMap contributors. A [2014 race report](https://www.ledauphine.com/montagne/2014/04/04/le-derby-de-la-meije-en-images) describes a finish at Chalvachaire at about 1,800 m; the fixed game finish above chosen within this named lower meadow is not intended to reproduce that specific edition.

The resort describes [descent from the Girose glacier through powder bowls, steep couloirs and forest trails](https://www.hautesvallees.com/la-grave/que-faire/en-hiver/freeride/), including [larch forest with clearings in the lower sector](https://www.hautesvallees.com/la-grave/equipement/le-refuge-evariste-chancel-depuis-la-grave-la-grave/). The game generates a sparse deterministic lower-elevation tree belt, only from 1,670–2,220 m on appropriate slopes with actual trunk collision and a clear finish meadow. This is stylized ecological distribution, not claimed to be a measured forest inventory.

## Validation

`tests/la-grave-dem.test.js` verifies exact data hashes/elevation anchors, buffered dimensions, real geographic path alternatives, and ordered swept checkpoint rules. `tests/la-grave-pilot-lines.js` is a test-only fixture derived by terrain-cost search at 20 m spacing; it is not a runtime prescribed route. Two terrain-derived alternatives, around 6.6 and 7.7 km, are driven with normal controls rather than teleporting or shaping the terrain.
