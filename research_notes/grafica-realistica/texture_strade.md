# Free Realistic Textures for Top-Down 2D Racing (Phaser)

Research date: 2026-12-31. All URLs below were fetched and verified to resolve (Poly Haven via its public API, ambientCG via API + asset pages, OpenGameArt via page fetch). Nothing downloaded yet.

Goal: TILEABLE photo-real textures for a textured-ribbon road renderer — asphalt, grass, sand/gravel runoff — plus kerbs, start/finish markings, tyre marks. Mobile target: 1K–2K is enough.

## License summary

| Source | License | Attribution | Commercial |
|---|---|---|---|
| Poly Haven (polyhaven.com) | CC0 | none required | yes |
| ambientCG (ambientcg.com) | CC0 | none required | yes |
| cgbookcase.com | CC0 1.0 | none required | yes |
| Kenney (kenney.nl) | CC0 | none required | yes (but cartoon style) |
| OpenGameArt | per-asset (CC0 / CC-BY / OGA-BY mixed) | varies — check each | varies |

Practical note for all PBR sources: you only need the **Color/Diffuse map** (single JPG/PNG). The big zip sizes quoted on ambientCG include normal/roughness/AO/displacement maps you won't use in a 2D game. Poly Haven lets you download the diffuse JPG alone.

---

## 1. Poly Haven — asphalt / road (all CC0, all seamless, 1K/2K/4K/8K, JPG/PNG/EXR)

Asset page pattern: `https://polyhaven.com/a/<slug>` (verified resolving). Diffuse-only download available per resolution. Photogrammetry-based, evenly lit (good for flat top-down use).

| Slug | URL | Why | Sizes (diffuse JPG) |
|---|---|---|---|
| `asphalt_track` | https://polyhaven.com/a/asphalt_track | Literally race-track asphalt (tags: race track, speedway, tarmac). Top pick for the ribbon. | 1K ~0.9 MB, 2K ~3.8 MB, 4K ~15 MB |
| `asphalt_pit_lane` | https://polyhaven.com/a/asphalt_pit_lane | Race-track pit-lane asphalt, includes painted line — usable for pit/edge variation. | 1K ~1.0 MB, 2K ~4.2 MB |
| `clean_asphalt` | https://polyhaven.com/a/clean_asphalt | Clean grey fine-grained tarmac; tags include racing/speedway/pit lane. Most neutral, tiles least noticeably. | 1K/2K/4K/8K |
| `asphalt_02` | https://polyhaven.com/a/asphalt_02 | Flat cracked grey asphalt road — good "worn street circuit" look. | 1K/2K/4K/8K |
| `aerial_asphalt_01` | https://polyhaven.com/a/aerial_asphalt_01 | Shot specifically for aerial/top-down use; flat, lightly cracked. | 1K/2K/4K/8K |

Also fine but second-tier: `asphalt_floor` (smooth, brownish), `asphalt_04` (sun-bleached, more weathered), `road_damaged` / `road_damaged_2` (potholes — only if you want a decayed track).

## 2. Poly Haven — grass / terrain / runoff (CC0)

Poly Haven is weak on lush green lawn; strong on dry/natural ground. Verified in the terrain category:

| Slug | URL | Use |
|---|---|---|
| `grass_ground` | https://polyhaven.com/a/grass_ground | Dry grass/turf with dirt — realistic trackside grass (think sun-dried circuit verges). |
| `grass_path_2` / `grass_path_3` | https://polyhaven.com/a/grass_path_2 | Grass with worn path/stones — variation band between road and field. |
| `aerial_grass_rock` | https://polyhaven.com/a/aerial_grass_rock | Green grass + rock, aerial capture. |
| `gravel_ground_01` | https://polyhaven.com/a/gravel_ground_01 | Fine gravel — runoff bed. |
| `gravelly_sand` | https://polyhaven.com/a/gravelly_sand | Sandy gravel — sand-trap runoff. |
| `coast_sand_01` | https://polyhaven.com/a/coast_sand_01 | Plain damp sand (also 02–05 variants). |
| `ground_grey` | https://polyhaven.com/a/ground_grey | Grey compacted gravel — paved runoff / paddock ground. |
| `aerial_mud_1` | https://polyhaven.com/a/aerial_mud_1 | Mud **with tyre tracks** (aerial) — rally/offroad sections, ready-made tyre ruts. |

## 3. ambientCG — asphalt / grass / gravel (all CC0, seamless by design — every page has a tiling preview; 1K–8K zips, JPG or PNG)

Asset page pattern: `https://ambientcg.com/view?id=<AssetId>` (verified). Download zips include the full PBR set; extract just `*_Color.jpg`.

Asphalt/road (79 results for "asphalt"; best verified candidates):
- **Asphalt031** — https://ambientcg.com/view?id=Asphalt031 — light grey street asphalt, photogrammetry (2024), very popular. Zip: 1K JPG 8 MB (color map alone is ~1–2 MB).
- **Asphalt033** — https://ambientcg.com/view?id=Asphalt033 — 2.5 m × 2.5 m coverage, larger patch = fewer visible repeats on a ribbon.
- **Asphalt025C** — https://ambientcg.com/view?id=Asphalt025C — darker fine asphalt variant.
- **Road007** — https://ambientcg.com/view?id=Road007 — 7.5 m × 7.5 m full road width; has markings, less useful for an arbitrary ribbon, good reference.
- Avoid RoadXXX series for the ribbon generally: they bake in lane markings/direction.

Grass (verified list): **Grass001–Grass008** — `https://ambientcg.com/view?id=Grass004` etc.
- **Grass004** (verified page): dense short lush suburban lawn, 1.4 m × 1.4 m, 700k downloads — the standard "nice green grass". Zip 1K JPG 10 MB.
- **Grass001/002** similar; **Ground037** = grass+dirt mix (scruffier, more realistic trackside).

Gravel/runoff (verified): **Gravel022** — https://ambientcg.com/view?id=Gravel022 — grey photoscanned fine pebbles, 1.5 m × 1.5 m, 1K–8K. Also Gravel023/040/041/042/043, Ground079S/L. For sand traps ambientCG also has a Sand category (browse https://ambientcg.com/list?q=sand).

Tyre-mark decal: **TireTracks001** — https://ambientcg.com/view?id=TireTracks001 — CC0 **decal** (alpha), tracks on wet sand. Right type for offroad/runoff tracks; not black skid rubber on asphalt.

## 4. cgbookcase.com (CC0 1.0, no attribution)

Verified via site search (https://www.cgbookcase.com/textures?search=road):
- Asphalt 01 / Asphalt 02 — https://cgbookcase.com/textures/asphalt-01 , https://cgbookcase.com/textures/asphalt-02 — plain tileable asphalt, up to 4K.
- Full road sets with baked markings (Two Lane Road Clean/Wet/Cracks etc.) — not for the ribbon, but the **road-marking decals** are interesting: Arrows/Stop/Bus/Bike/Yield Road Marking 01 (e.g. https://cgbookcase.com/textures/arrows-road-marking-01) — white painted-paint decals you can recolor/adapt for grid markings.
- No kerb/curb textures on the site.

## 5. OpenGameArt / itch.io / Kenney — realistic track-piece packs: essentially none

Checked and rejected (documented so we don't re-research):
- **Kenney Racing Pack** — https://kenney.nl/assets/racing-pack — CC0, 420 assets, top-down, includes track tiles + finish line, but flat **cartoon/vector** style. Not realistic. (Useful fallback for prototyping.)
- **"race tracks" by julijj** — https://opengameart.org/content/race-tracks-0 — CC0 and tempting on paper (track ground, grass, leca/gravel, tyre wall, start grid `parrilla`, finish `meta`) but verified files are **32×32 px pixel art**. Rejected.
- **RaceTrack Tiles (openfun)** — https://opengameart.org/content/racetrack-tiles — CC0, one 2.4 MB PNG of track segments; verified preview = stylized black/red vector with guardrails. Not realistic.
- **Race Track Tile Set** — https://opengameart.org/content/race-track-tile-set — OGA-BY 3.0 (attribution required), 12 MB PNG tile set, vector-ish top-down track pieces **with kerbs**. Closest thing to a track-piece pack; only if attribution is acceptable.
- **Race Track Tiles (TRBRY)** — https://opengameart.org/content/race-track-tiles — CC-BY 3.0 / OGA-BY 3.0, simple tiles, not photo-real.
- **Racing 2D Game Kit** — https://opengameart.org/content/racing-2d-game-kit — OGA-BY 3.0, cartoon.
- itch.io: no free CC0 photo-real top-down track pack found. "Photorealistic Seamless Asphalt Texture Pack 1" (https://codezly.itch.io/photorealistic-seamless-asphalt-texture-pack-1) is $3, AI-assisted, 1024 px, license unstated — skip; Poly Haven/ambientCG beat it for free.

Conclusion: **no high-quality realistic top-down track-piece pack exists for free.** The ribbon-renderer approach with CC0 PBR color maps is the right call.

## 6. Kerbs (red-white racing curbs): no ready-made CC0 texture exists

Searched OGA (keywords kerb/curb: zero relevant hits), ambientCG, Poly Haven, cgbookcase. Nothing CC0 and realistic.

Recommended approach — **generate procedurally** (it's a 2-color stripe):
1. Draw alternating red (#C8102E-ish) / white blocks along a strip (e.g. 256×64, stripe length ~128 px).
2. Multiply a 10–20% opacity crop of the chosen asphalt/concrete color map on top for photo grain.
3. Slight inner shadow on the road-side edge. Result tiles perfectly along the ribbon edge by construction and matches the asphalt's grain/lighting — better than any third-party kerb photo would.

Fallback with attribution: kerbs inside the OGA-BY Race Track Tile Set above.

## 7. Start/finish line, grid, tyre marks

- **Checkerboard finish line**: generate (two-tone checker + the same asphalt-grain multiply as the kerbs). No free realistic decal found; not worth hunting further.
- **Grid slots / painted lines**: white paint look — recolor cgbookcase Road Marking decals (CC0) or draw rectangles + grain overlay. Poly Haven `asphalt_pit_lane` shows exactly what painted white on tarmac should look like — use it as reference or crop source (CC0 allows it).
- **Tyre/skid marks on asphalt**: no CC0 decal found anywhere. Standard genre solution: draw them at runtime in Phaser (RenderTexture + a soft dark brush stamped per rear wheel when sliding) — this is dynamic anyway and free. For pre-baked dirt ruts: `aerial_mud_1` (Poly Haven) or `TireTracks001` (ambientCG decal).

## Phaser notes

- Use power-of-two sizes (512 or 1024) so `setRepeat`/tiling and mipmaps work on WebGL mobile.
- 1K diffuse JPGs are ~1 MB each; convert to 512–1024 px WebP/basis for shipping (asphalt compresses very well).
- Real-world scale: ambientCG lists physical size (Grass004 = 1.4 m, Gravel022 = 1.5 m); match UV scale so grain size is consistent between road (~8–10 m wide ribbon) and terrain.

---

## RECOMMENDED PICKS

| # | Asset | Role | Source / URL | License | Res |
|---|---|---|---|---|---|
| 1 | **asphalt_track** | main road ribbon | https://polyhaven.com/a/asphalt_track | CC0 | 1K–8K (2K JPG ~3.8 MB) |
| 2 | **clean_asphalt** | alt road / pit area (most tile-friendly) | https://polyhaven.com/a/clean_asphalt | CC0 | 1K–8K |
| 3 | **Grass004** | lush green grass | https://ambientcg.com/view?id=Grass004 | CC0 | 1K–8K |
| 4 | **grass_ground** | dry/realistic trackside grass variant | https://polyhaven.com/a/grass_ground | CC0 | 1K–8K |
| 5 | **Gravel022** | gravel-trap runoff | https://ambientcg.com/view?id=Gravel022 | CC0 | 1K–8K |
| 6 | **coast_sand_01** | sand runoff | https://polyhaven.com/a/coast_sand_01 | CC0 | 1K–8K |
| 7 | **asphalt_pit_lane** | pit lane + painted-line reference/crop source | https://polyhaven.com/a/asphalt_pit_lane | CC0 | 1K–8K (1K JPG ~1 MB) |
| 8 | **TireTracks001** | offroad tyre-track decal | https://ambientcg.com/view?id=TireTracks001 | CC0 | decal w/ alpha |

Kerbs, finish line, grid markings, asphalt skid marks: **procedural** (stripe/checker + asphalt-grain multiply; runtime RenderTexture for skids). No free realistic assets exist for these; generating them also guarantees visual consistency with pick #1.
