# Inferno mapped recreation

The official event is advertised as 14.9 km with ~1,990 m elevation loss; the actual connected OpenStreetMap piste centreline used in this game is 11.42 km horizontally, starting near 2,790 m and finishing in Lauterbrunnen at approximately 813 m. It includes the full geographical start-to-valley extent rather than the abbreviated modern Winteregg finish (~1,585 m). It is a mapped recreation, **not a surveyed race line or a navigation product**. The map's distance is not inflated to the event's advertised figure.

## Pinned data and provenance

* Source: Federal Office of Topography swisstopo (© swisstopo); native swissALTI3D 2 m 2024/2025 terrain tiles in LV95 / LN02, quantised to quarter-metre heights. Twenty-two full native tiles cover the route and 220 m margin; 100 m samples from official swissALTIRegio 10 m source provide the 30 km panorama (Eiger, Mönch and Jungfrau). No terrain elevations are modified. Sources, acquisition years, URLs and SHA256 are pinned in `scripts/inferno-dem-source-manifest.json`.
* [swisstopo free geodata conditions](https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices).
* OpenStreetMap contributors, [ODbL](https://www.openstreetmap.org/copyright), selected actual OSM piste ways, closed woodland polygons and complete forest multipolygons stored with source way IDs/versions in `scripts/inferno-osm-route.json`. [Infernorennen route relation 18893805](https://www.openstreetmap.org/relation/18893805) contains only three central members; adjacent mapped pistes provide continuous upper and lower sections. A 30 m unmarked transition between Kanonenrohr and the lower Variante Inferno is interpolated explicitly. The geometric route follows the official published named sections rather than extending the track with invented kilometres. The horizontal line alone is rounded (12 m kernel) to avoid instantaneous corners at sparse mapped vertices; native terrain remains unchanged.
* [Mürren tourism race description](https://muerren.swiss/de/events/detail-events/inferno-skirennen-5564fcc8-beac-457d-b187-7914350acd06.html), [Switzerland Tourism](https://www.myswitzerland.com/en-us/experiences/inferno-slopes/), and [Swiss living traditions race description](https://www.lebendige-traditionen.ch/dam/tradition/de/dokumente/tradition/be/internationales_inferno-rennenmuerren.pdf.download.pdf/internationales_inferno-rennenmuerren.pdf) establish terrain/landmarks, not digital geometry.
* Winteregg bridge is identified in the race description. Bare-earth DTM properly omits the deck: 6 m trench beneath the crossing. Game bridge metadata gives a simple approximately 15 m deck between the measured banks, distinct from natural DTM.

## Regenerate

```powershell
python apps/alpine-rush/scripts/prepare-inferno-dem.py --cache <download-cache>
```

Requires numpy, Pillow, requests. The script refetches missing files from exact pinned source URLs and verifies SHA256 before use. It regenerates `src/mapped-race-inferno-data.js`; no remote request is required by the browser. 

## Gate footprints

The current Inferno race deliberately uses 50 m flag pairs at all 112
existing stations, independent of difficulty, and a 28 m legal half-width.
The original OSM-aligned prepared surface width and native elevation are
unchanged. The historical trail-width evidence below describes the actual
narrow trail, not the new flag aperture; outer snow banks, exposed rock and
physical source woodland remain real terrain hazards. Finish timing stripe
and boundary markers use the legal width, while the arch remains on the
existing prepared alignment. Best times use the new race layout identity.

The prior gate-footprint fitter used the original OSM piste centreline and native cross-section profiles. The reusable `scripts/mapped_gate_footprint.py` chooses nearby stable cross-sections up to 30 m (45 m only if necessary) from nominal stations, keeps offsets within 1 m, and estimates a physical post-to-post width from measured transverse slope and rise. On the lower forest road, widths are 3.8–4.8 m; forest traverses 5.8–6.8 m, wider alpine piste up to 13.8 m. One nominal gate at 10,475 m could not fit on a supported switchback cross-section and is omitted. The measured native terrain, rounded route guide and playable corridor are unchanged. These are estimated winter trail footprints, not surveyed infrastructure widths. The preserved measurements continue to describe trail support.

On the high Engetal/Variante Inferno traverse, native longitudinal slopes near zero coexist with steep transverse slopes (roughly 0.4–0.8 rise/run). The sidehill fitter therefore caps these gates to 3.5–4.5 m and 1.45 m of sampled post rise, using the same quantised native heights as the game. It preserves the source OSM centre rather than inventing a summer terrain bench; one unsupported station is moved 5 m along that same source trail. The same longitudinal/cross-slope test identifies other narrow traverses without narrowing broad fall-line piste gates. All 112 gates remain passable in both control modes. The raw DTM, horizontal guide and overall course length are unchanged.
Woodland extraction includes 9 verified OSM multipolygon relations (including 10 outer polygon groups and interior clearing rings), not only standalone woodland ways. Relations missing members were retrieved from the official OSM full-relation API before assembly, with IDs/versions pinned in the source JSON. Game tree positions remain deterministic and procedural within source polygons and clear the original prepared trail. Trees on surrounding natural terrain remain physical obstacles even inside the widened race boundary. No guessed woodland coverage is used.
