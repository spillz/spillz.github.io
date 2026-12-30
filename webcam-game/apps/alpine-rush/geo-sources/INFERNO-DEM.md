# Inferno mapped recreation

The official event is advertised as 14.9 km with ~1,990 m elevation loss; the actual connected OpenStreetMap piste centreline used in this game is 11.42 km horizontally, starting near 2,790 m and finishing in Lauterbrunnen at approximately 813 m. It includes the full geographical start-to-valley extent rather than the abbreviated modern Winteregg finish (~1,585 m). It is a mapped recreation, **not a surveyed race line or a navigation product**. The map's distance is not inflated to the event's advertised figure.

## Pinned data and provenance

* Source: Federal Office of Topography swisstopo (© swisstopo); native swissALTI3D 2 m 2024/2025 terrain tiles in LV95 / LN02, quantised to quarter-metre heights. Twenty-two full native tiles cover the route and 220 m margin; 100 m samples from official swissALTIRegio 10 m source provide the 30 km panorama (Eiger, Mönch and Jungfrau). No terrain elevations are modified. Sources, acquisition years, URLs and SHA256 are pinned in `scripts/inferno-dem-source-manifest.json`.
* [swisstopo free geodata conditions](https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices).
* OpenStreetMap contributors, [ODbL](https://www.openstreetmap.org/copyright), selected actual OSM piste ways and closed woodland polygons stored with source way IDs/versions in `scripts/inferno-osm-route.json`. [Infernorennen route relation 18893805](https://www.openstreetmap.org/relation/18893805) contains only three central members; adjacent mapped pistes provide continuous upper and lower sections. A 30 m unmarked transition between Kanonenrohr and the lower Variante Inferno is interpolated explicitly. The geometric route follows the official published named sections rather than extending the track with invented kilometres. The horizontal line alone is rounded (12 m kernel) to avoid instantaneous corners at sparse mapped vertices; native terrain remains unchanged.
* [Mürren tourism race description](https://muerren.swiss/de/events/detail-events/inferno-skirennen-5564fcc8-beac-457d-b187-7914350acd06.html), [Switzerland Tourism](https://www.myswitzerland.com/en-us/experiences/inferno-slopes/), and [Swiss living traditions race description](https://www.lebendige-traditionen.ch/dam/tradition/de/dokumente/tradition/be/internationales_inferno-rennenmuerren.pdf.download.pdf/internationales_inferno-rennenmuerren.pdf) establish terrain/landmarks, not digital geometry.
* Winteregg bridge is identified in the race description. Bare-earth DTM properly omits the deck: 6 m trench beneath the crossing. Game bridge metadata gives a simple approximately 15 m deck between the measured banks, distinct from natural DTM.

## Regenerate

```powershell
python apps/alpine-rush/scripts/prepare-inferno-dem.py --cache <download-cache>
```

Requires numpy, Pillow, requests. The script refetches missing files from exact pinned source URLs and verifies SHA256 before use. It regenerates `src/mapped-race-inferno-data.js`; no remote request is required by the browser. 
