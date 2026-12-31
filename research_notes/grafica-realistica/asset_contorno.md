# Realistic top-down assets for circuit surroundings + cars (Phaser)

Research date: 2026-12-31. Goal: replace cartoon Kenney assets with a realistic straight-down look.
Every URL below was fetched and verified today unless marked **[unverified]**. Licenses were read from the
actual asset page (OGA license field, Sketchfab API license object, site license pages).

**Headline finding:** ready-made *realistic* top-down 2D sprites barely exist for free. The only genuinely
realistic 2D pack found is Chabull's rendered trees. Everything else realistic must come from the
render-it-yourself route: CC0/CC-BY 3D models (Poly Haven, Sketchfab) rendered straight-down with the
existing three.js pipeline into PNGs with alpha. That route also gives consistent lighting/shadow angle
across all props — a big win for a coherent look.

---

## 1. Ready-made 2D top-down sprites (verified)

### Trees
- **Trees and Bushes — Chabull** (OpenGameArt)
  https://opengameart.org/content/trees-and-bushes
  License: **CC-BY 3.0** (credit "chabull"). ~45 tree/bush canopies, 3D-rendered straight-down,
  semi-realistic with per-leaf detail and shading. Formats: PSD + PNG + JSON (zip `trees.zip`);
  preview sheet 512x512, individual sprites roughly 48–128 px, PSD source for upscale.
  Style: semi-real rendered — reads as realistic at mobile scale. **Best 2D tree pack found.**
- **Tree Collection v2.6 — Bleed** (OpenGameArt)
  https://opengameart.org/content/tree-collection-v26-bleeds-game-art
  License: **CC-BY 3.0**. 64 high-quality painted trees, PNG, but ~3/4 perspective (not straight-down).
  Only usable if the camera look tolerates slight tilt. Semi-real painted.
- Rejected: `trees-top-down-fake-shadow` (CC0, flat cartoon), Croomfolk baobab pre-renders
  (top-down renders but **CC-BY-SA 4.0** = viral, and low-poly style), 446/425 "free top down tiled RPG
  assets" (stylized RPG look).

### Cars
- **Free Top Down Car Sprites by Unlucky Studio** (OpenGameArt)
  https://opengameart.org/content/free-top-down-car-sprites-by-unlucky-studio
  License: **CC0** (page states royalty-free, credit optional; OGA license field: CC0).
  9 vehicles: Audi, Viper, "simple car", taxi, police (animated), ambulance (animated), mini-truck,
  mini-van, truck. High-resolution PNG with alpha (preview 600x600/car). Zip:
  `Topdown_vehicle_sprites_pack_Unluckystudio.zip`. Style: semi-realistic flat-shaded vector —
  not photoreal, but detailed, true top-down, and the taxi/ambulance/trucks double as **service vehicles**.
- **Top Down Cars — The Wolf** (OGA) https://opengameart.org/content/top-down-cars — CC0, 6 individual
  PNG street cars (car1–car6). Simple semi-real; small. Filler only.
- **Top Down Cars — Velcronator** (OGA) https://opengameart.org/content/top-down-cars-0 — CC0, one car
  model in 7+ colors, PNG + source SVG (recolor at will). Flat style.
- **Top Down F1 Cars — EdSquare** (OGA) https://opengameart.org/content/top-down-f1-cars — CC0,
  6 F1 cars on one 564x449 sheet + SVG. Author calls them "quick and dirty"; flat. Placeholder tier.
- **2D Old Cars Pack — Carlos Alface** (OGA) https://opengameart.org/content/2d-old-cars-pack —
  **OGA-BY 3.0** (attribution). 48 vintage cars PNG w/ alpha. Preview inspected: flat solid-color,
  cartoonish — fails the realism bar; listed only for its 48-color variety.
- **Tanks and Trucks — Chabull** (OGA) https://opengameart.org/content/tanks-and-trucks — CC-BY 3.0,
  rendered top-down military trucks (same renderer as his trees). Could pass as weathered service trucks.
- **Reiner's Tilesets — rallye cars** https://www.reinerstilesets.de/graphics/2d-grafiken/2d-vehicles/ —
  red/green/blue/silver rally cars, 32 rotation steps each, pre-rendered 3D. License page
  (https://www.reinerstilesets.de/graphics/lizenz/, verified): free for commercial use, **credit
  "Reiner 'Tiles' Prokein" required**, no redistribution of raw files. Caveat: "Isoformat 4:3"
  (slightly isometric, not pure top-down) and dated render quality.

### Trackside (2D)
- **Race Track Tile Set — CraftPix via OGA** https://opengameart.org/content/race-track-tile-set —
  **OGA-BY 3.0**, PNG zip. **Racing 2D Game Kit — CraftPix via OGA**
  https://opengameart.org/content/racing-2d-game-kit — **OGA-BY 3.0**, PNG zip.
  Both include track + trackside props but are flat vector style (cartoon-adjacent). Fallback only.
- No free *realistic* 2D top-down grandstand, pit building, tyre stack, guardrail, crowd or billboard
  sprite pack was found on OGA/itch/CraftPix. This category must be rendered from 3D (section 2).

---

## 2. Render-it-yourself: CC0 / CC-BY 3D models (RECOMMENDED ROUTE)

Pipeline: load glTF in three.js, orthographic camera pointing straight down (-Y/-Z), one directional light
at a fixed azimuth shared by all props (consistent shadows), render to transparent PNG at 2–4x target size.

### Poly Haven — all CC0, no attribution (license verified at https://polyhaven.com/license)
20 photoscanned/realistic tree models (glTF/Blend/FBX, 1K–4K PBR textures), API-listed today:
- https://polyhaven.com/a/fir_tree_01 (large conifer)
- https://polyhaven.com/a/pine_tree_01
- https://polyhaven.com/a/jacaranda_tree (broadleaf, great canopy from above)
- https://polyhaven.com/a/island_tree_01 / island_tree_02 / island_tree_03
- https://polyhaven.com/a/tree_small_02, fir_sapling, pine_sapling_small/medium, quiver_tree_01/02,
  searsia_burchellii, searsia_lucida, dead_tree_trunk_02, tree_stump_01/02 …
Full list: https://polyhaven.com/models?c=trees — render 5–8 species at 2–3 rotations each = a realistic
forest sprite library for free, zero attribution. **Top pick for trees.**

### Sketchfab — downloadable, license per model (all verified via Sketchfab API v3 today)
Free account needed to download (glTF auto-conversion available). CC-BY = credit author + link.
Keep a credits file per model.

Cars (render top-down, recolor body materials for 4+ liveries):
- **Volkswagen Golf Mk1 GTI 1.6 (1976)** — Nozich — **CC0** — 125k faces, realistic PBR.
  https://sketchfab.com/3d-models/volkswagen-golf-mk1-gti-16-1976-cf7574440ab9462f94fe50a491c884f0
- **Peugeot 205 GTi 1.6 (1984)** — Nozich — **CC0** — 119k faces, realistic PBR.
  https://sketchfab.com/3d-models/peugeot-205-gti-16-1984-54788c2293df4f6ba5f51c17336c893d
- **Formula 1 model 4 games low poly** — rimao — **CC-BY** — 1k faces, game-ready F1.
  https://sketchfab.com/3d-models/formula-1-model-4-games-low-poly-d0dae9b44c7f4d5393eea3fe6bb5f48a
- **Mazda MX5 Race Car** — Peter.Stephan — **CC-BY** — 22.7k faces, liveried race car.
  https://sketchfab.com/3d-models/mazda-mx5-race-car-0274225dde57412289e22a2f0febd847
- Also found: 2024 Porsche 992 GT3 R (CC-BY, 489k faces, photoreal) —
  https://sketchfab.com/models/b76c9b2ae2d548c3869426eac4ab8a19 — gorgeous but see brand caveat below.

Trackside:
- **Race Track Assets Pack** — alex20010804 — **CC-BY** — 10 models: concrete barrier, **tyre barrier**,
  fence, safety rail, brake markers (50–200 m), speed-limit markers, lights, light post, **cone**, post;
  2K PBR (albedo/metallic/roughness/normal). One download covers most trackside needs.
  https://sketchfab.com/3d-models/race-track-assets-pack-4a863e7005d647adb2f72775cf41e808
- **F1 Pit Garage - Free Scene** — xabokhlo — **CC-BY** — real-scale 8.5x10.2 m garage, 859k tris,
  35 PBR materials, includes tyre stacks, tyre rack, workbenches, sectional doors. Render from above
  (roof off / roof on) = pit building sprite + interior props.
  https://sketchfab.com/3d-models/f1-pit-garage-free-scene-4fc3fcbab7bc45f688c69914e2ff2fdf
- **Racetrack tire stack standard (v2)** — mira9 — **CC-BY** — 960 faces, purpose-built racetrack tyre
  stack (also v1 and yellow-orange variants by same author).
  https://sketchfab.com/3d-models/racetrack-tire-stack-standard-v2-65cc7bcf581646a3bc42cf31d0580bcb
- **Sports Bleachers** — justice2free — **CC-BY** — 572 faces, simple grandstand.
  https://sketchfab.com/3d-models/sports-bleachers-10a22c724d1a4083bab2d64cdbac6f01
- **Bleacher bay - Free 3D Model** — horrd — **CC-BY** — 19k faces, more detailed grandstand module
  (tile it sideways for long stands).
  https://sketchfab.com/3d-models/bleacher-bay-free-3d-model-fa0903eafae1436a96b8eed6c46f78e8
- **GuardRail and Terminal** — xplanepilot — **CC-BY** — 2.9k faces, Armco-style guardrail.
  https://sketchfab.com/3d-models/guardrail-and-terminal-693dee3dc6a1495f90ab0ba1f8237cb4
- **Barrier & Traffic Cone Pack** — sabriayes — **CC-BY** — 5.1k faces.
  https://sketchfab.com/3d-models/barrier-traffic-cone-pack-23c4dfca76a24bf0b21894847867af2a
- Tents (paddock/hospitality): "Pop-up vendor tent" (CC-BY, 48k faces)
  https://sketchfab.com/models/5b656e72fd73495fba3e5103e5a32660 ; "Tent Canopy - rectangular"
  (CC-BY, 2k faces) https://sketchfab.com/models/256b7c9e92d54a49af295be120b5ec59
- Note: searched CC0-only on Sketchfab (`licenses=cc0`): almost nothing usable in the racing domain —
  the two Nozich cars above are the CC0 gems. Everything else worth having is CC-BY.

### OpenGameArt 3D
- **Modular Racetrack - 3D Models** — Fertile Soil Productions — **CC0** — .obj modular racetrack pieces
  (Asset Forge kit). https://opengameart.org/content/modular-racetrack-3d-models
  Untextured low-poly: useful for layout/blockout, too stylized for the realistic final look.

### Caveats for 3D route
- **Real-brand cars** (Porsche, VW, Peugeot, McLaren…): the *model file* license (CC0/CC-BY) does not
  clear trademark/design rights on the real car. At small top-down mobile scale with custom liveries the
  practical risk is low, but prefer de-badged/generic renders; the rimao F1 and MX5 read as generic once
  recolored. Safest: recolor + remove logos in the render.
- Sketchfab CC-BY attribution: credit author name + model URL (an in-game credits screen is fine).

---

## 3. Textures for track/billboards/helipad — ambientCG (CC0)
https://ambientcg.com — all assets **CC0**, verified on site ("released under the Creative Commons CC0
license… including commercially"). Use for: asphalt + kerb + grass + gravel-trap ground tiles (search
"Asphalt", "Road", "Grass", "Gravel"), concrete for pit lane, and as billboard/helipad base textures
(paint the H / sponsor text yourself — that sidesteps all logo-rights issues). This is also the fastest
way to make the *track itself* photoreal, which matters more than any prop for the aerial look.

Crowds: no realistic free top-down crowd pack exists. From directly above a crowd is noise — recommend
procedural: instanced 2–3 px colored dots/ellipses over the grandstand sprite (cheap in Phaser, looks
exactly like aerial photos of stands).

---

## 4. Aerial / orthophoto sources (for texture cutouts)
- **USDA NAIP** (US agriculture aerial program, 0.6–1 m/px): listed on data.gov as **US public domain**
  (`us-pd`): https://catalog.data.gov/dataset/national-agriculture-imagery-program-naip-imagery ;
  access via https://registry.opendata.aws/naip/index.html (listed "Public Domain with Attribution"
  requested, not required) or USGS EarthExplorer. Legally cleanest aerial source.
- **OpenAerialMap**: https://openaerialmap.org/about/ — all imagery **CC-BY 4.0** ("attribution as
  contributors of Open Imagery Network"). Commercial OK with credit. Often higher resolution (drone).
- Practical note: cutting trees out of orthophotos gives baked-in sun shadows and ragged edges at game
  zoom; better used as ground-texture reference / grass-gravel tiles than as tree sprites. The Poly Haven
  render route beats orthophoto cutouts for props.
- **Avoid meye.dk** cutout trees: free, but terms (verified at https://meye.dk/info/) ban use "as free
  standing pictures or for advertisements" and never mention games/commercial — not a clean license.

## 5. Marketplaces — why they're excluded
- **Unity Asset Store free assets**: the Asset Store EULA licenses assets for use in projects, tied to
  Unity's ecosystem; exporting to a Phaser game is not clearly permitted. Skip.
- **Fab (Unreal)**: per-item licenses; most free items are "Fab Standard" (engine-agnostic but
  redistribution limits) — usable in principle, but nothing racing-specific/realistic surfaced that beats
  the Sketchfab/Poly Haven picks. Check the per-item license badge if ever used.
- **itch.io**: currently behind a bot-verification wall from this machine — pages could not be opened
  (and the wall was not bypassed). Leads from search snippets, **[unverified]**:
  https://wonki-son.itch.io/free-top-down-tree-pack (CC0 per snippet, likely stylized),
  https://ibrahim-smati.itch.io/racing-cars (CC-BY 4.0 per snippet, vector style). Verify manually
  in a normal browser before relying on them.
- **CraftPix.net** also blocks automated fetching (403); its freebies are flat vector style anyway —
  the two OGA-mirrored CraftPix packs in section 1 are the verified subset.

---

## RECOMMENDED PICKS (max 10)

| # | Asset | Use | License | Format |
|---|-------|-----|---------|--------|
| 1 | Poly Haven tree models (fir_tree_01, pine_tree_01, jacaranda_tree, island_tree_01–03…) — https://polyhaven.com/models?c=trees | Realistic trees: render straight-down to PNG via three.js | CC0 | glTF/Blend, PBR |
| 2 | Chabull "Trees and Bushes" — https://opengameart.org/content/trees-and-bushes | Instant 2D tree canopies (use while the render pipeline is built) | CC-BY 3.0 (credit chabull) | PNG+PSD+JSON, alpha |
| 3 | Unlucky Studio top-down cars — https://opengameart.org/content/free-top-down-car-sprites-by-unlucky-studio | Street/service vehicles: taxi, ambulance, trucks, vans (paddock dressing) | CC0 | Hi-res PNG, alpha |
| 4 | VW Golf Mk1 GTI (Nozich) — https://sketchfab.com/3d-models/volkswagen-golf-mk1-gti-16-1976-cf7574440ab9462f94fe50a491c884f0 | Realistic player/AI car: render top-down, recolor for 4+ liveries | CC0 (de-badge in render) | glTF via Sketchfab |
| 5 | Peugeot 205 GTi (Nozich) — https://sketchfab.com/3d-models/peugeot-205-gti-16-1984-54788c2293df4f6ba5f51c17336c893d | Second distinct car silhouette, same treatment | CC0 (de-badge) | glTF |
| 6 | Formula 1 low poly (rimao) — https://sketchfab.com/3d-models/formula-1-model-4-games-low-poly-d0dae9b44c7f4d5393eea3fe6bb5f48a | Open-wheel option; trivial to recolor (1k faces) | CC-BY (credit rimao) | glTF |
| 7 | Race Track Assets Pack (alex20010804) — https://sketchfab.com/3d-models/race-track-assets-pack-4a863e7005d647adb2f72775cf41e808 | Tyre barriers, concrete walls, safety rail, fence, cones, markers — one pack | CC-BY | glTF, 2K PBR |
| 8 | F1 Pit Garage Free Scene (xabokhlo) — https://sketchfab.com/3d-models/f1-pit-garage-free-scene-4fc3fcbab7bc45f688c69914e2ff2fdf | Pit building + tyre stacks + garage props from above | CC-BY | glTF, PBR |
| 9 | Bleacher bay (horrd) — https://sketchfab.com/3d-models/bleacher-bay-free-3d-model-fa0903eafae1436a96b8eed6c46f78e8 (fallback: Sports Bleachers, justice2free) | Grandstands: tile the rendered module; add procedural crowd dots | CC-BY | glTF |
| 10 | ambientCG textures — https://ambientcg.com (Asphalt/Road/Grass/Gravel/Concrete) | Photoreal track surface, kerbs, run-off, billboard/helipad bases | CC0 | JPG/PNG PBR sets |

Attribution file to ship in credits: chabull (OGA), rimao, alex20010804, xabokhlo, horrd/justice2free
(Sketchfab, CC-BY: name + model link). Everything else above is CC0.
