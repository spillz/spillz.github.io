# Bec des Rosses freeride

One open mountain, four geographic finish areas and twelve snowy launch sites. North-facing couloirs, the exposed west ridge, southwest/south slopes and eastern glacial terrain all use natural-scale measured topography. The start and destination names identify game locations, not official ski routes. No checkpoint sequence or artificial ski-line corridor is prescribed.

## Data and reproduction

Federal Office of Topography swisstopo, [swissALTI3D](https://www.swisstopo.admin.ch/en/height-model-swissalti3d), 2024 native 2-metre tiles. Attribution © swisstopo; [terms of use](https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices). `scripts/bec-swisstopo-tiles.json` pins all 49 source tiles by SHA-256. Coordinates are in LV95 / EPSG:2056 (LN02 heights); map offsets below are east/south metres from the native summit pixel centre E2589273, N1102279 (approximately 3222.5m elevation).

The `freeride-bec-unified-dem-data.js` payload contains 1773 × 1773 native 2m samples (quarter-metre encoding) and the actual 20m regional panorama. The playable extent is x ∈ [−1650,1650], z ∈ [−1250,2050], with 122m native raster buffer beyond play. Full native geometry uses compact vertex attributes; height sampling is not coarsened. No DTM smoothing, height deformation or game-line ramp is applied. The shared rock/snow material field is a gameplay interpretation of the measured slope and curvature, not observed snow cover.

Rebuild from cached or downloaded hash-verified source tiles:

```powershell
python apps/alpine-rush/scripts/prepare-freeride-bec-unified-dem.py --cache <SwissALTI3D-cache>
```

`bec-unified-sites.json` records the actual selected game markers and permitted-pair constraints. The unified data module is loaded lazily; no second terrain payload is needed for its other aspects.

## Geography and selections

| Destination | Projected offset (E,S metres) | Source elevation |
|---|---:|---:|
| North basin | −390, −755 | 2619m |
| West basin | −1325, +375 | 2399m |
| South basin | +550, +1750 | 2386m |
| East basin | +1250, +750 | 2512m |

The eastern destination uses the lower east-southeast apron rather than an upper bowl across an intervening crest, allowing a more continuous descent. The summit can reach any of the four destinations. Other starts are restricted to physically tested pairings, rather than presenting unsafe or uphill cross-mountain connections between every pair.

| Launch | Offered destinations |
|---|---|
| Summit | North, West, South, East |
| West spur | North |
| East buttress | North, East |
| Far west crest | North, West |
| West rib | North |
| Upper east shoulder | North, East |
| Far east ridge | North, East |
| Upper southwest shoulder | West |
| Southwest rib | West |
| Upper southeast shelf | South, East |
| Eastern flank | South, East |
| West nose | North |

All 21 offered start/destination pairs were tested in both control modes, from the normal start/countdown, with the actual native terrain/collision and real steering/braking inputs. Test traces are validation fixtures, not game routes. The steep West nose launch at x−82,z−30 (3174m) has approximately 14m initial descent in 10m, with over 12 seconds cumulative airborne time in the tested North basin descent. West rib is launched at x-222,z-90 (3084m), one native 2m sample west of the earlier site. The snowy slope remains playable in both modes (75.37s test descent, 10.35s airtime); farther west launch attempts met real exposed terrain and were not offered. East buttress has moved 95m south and 30m east to (150,-20), 3133.75m on the higher crest, with tested North and East descents (103.37s and 178.58s). Far east ridge has moved 65m south and 60m east to (480,-35), 3063.375m, on the convex ridge, with both North and East descents (133.00s and 141.91s); the East line includes about 27m accumulated ascent. The course and its endpoints are fictional skiing challenges, not real-world ski guidance.

## Runtime notes

The unified course's bounds and terrain-rooted outcrops differ from the separate aspect variants, so it uses a new score identity. Prior records are retained locally but are not mixed into the new timing table. Native 2m geometry remains intact: compact signed 16-bit normals and normalized material fallback weights, world-derived UVs and grain, and omitted redundant local snow coordinates reduce the worker transfer to about 128.5 MiB from 179 MiB. Actual desktop Chrome measured about 309 MiB active scene estimate; mobile-class browser cache discards the oversized scene when changing courses. This is a large map, and actual phone performance depends on the device.