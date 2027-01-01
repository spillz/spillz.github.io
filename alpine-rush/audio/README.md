# Alpine Rush audio

These clips are edits of recordings supplied in the repository's root `assets/` folder. Originals remain untouched. Creator names below are taken from those supplied filenames; no license grant is inferred from a filename, and no source license metadata was supplied with these files.

| Output | Supplied recording / filename credit | Source start / duration |
| --- | --- | --- |
| ski | `567839__lydmakeren__alpine_ski_pov-stereo-out.wav` | 50 / 8.4 s |
| ice | `593623__rehanjo__skates-on-ice.wav` | Spectral hold of 3.58-3.90 s |
| collision-1 | `232358__richerlandtv__heavy-impacts.mp3` | 0.39 / 0.44 s |
| collision-2 | Same impact recording | 1.18 / 0.44 s |
| collision-3 | Same impact recording | 2.02 / 0.60 s |
| gate-pass | `668791__jolup123__success.mp3` | 0 / 1.35 s |
| gate-miss | `483598__raclure__wrong.mp3` | 0 / 0.22 s |
| finish | `456965__funwithsound__short-success-sound-glockenspiel-treasure-video-game.mp3` | 0 / 2.1 s |

Rebuild from the workspace root with FFmpeg on PATH (or set `FFMPEG_PATH` to its executable):

```sh
npm run audio:prepare --workspace=alpine-rush
npm run audio:check --workspace=alpine-rush
```

`scripts/prepare-audio.mjs` contains the edit definitions. It high-pass filters and adjusts levels, crossfades the 8-second skiing loop by 400 ms, and fades short effects in/out. `scripts/ice-texture.mjs` averages the spectrum of one steady 320 ms scrape section and holds that spectral envelope across a 5.46-second periodic resynthesis. Seeded phases create a consistent friction texture without switching snippets, repeating stroke envelopes, stereo wandering or fast gain leveling. Ice playback stays at a fixed pitch; speed and carving affect volume only. This replaces the multi-stroke granular edit that sounded uneven despite having no silent gaps. No external sound was downloaded.

Outputs are 48 kHz Opus (64 kbps stereo / 48 kbps mono) and MP3 fallback (96 / 64 kbps), about 326 KB combined. The manifest records exact edits, durations and encoded byte counts. Normal development/builds use the prepared files and do not require FFmpeg.

`scripts/check-audio.mjs` decodes both formats and checks duration, finite samples, peak headroom, loop seam discontinuity and faded effect endpoints. Ice additionally checks 50 ms RMS windows for dips/accents and three frequency bands over 250 ms windows for changing tone. Current ice exports stay within 88-109% of median RMS; each tested band varies less than 1 dB over the loop. Runtime playback adds volume ramps, short effect envelopes and compression for overlapping voices. These checks do not replace listening on speakers/headphones; the revised texture has not been auditioned by the agent. No music was downloaded or generated.
