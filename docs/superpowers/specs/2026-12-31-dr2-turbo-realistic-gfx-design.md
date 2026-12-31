# DrawRace 2 mechanics + realistic graphics

Date: 2026-12-31 · Status: draft for review

## Intent

Bring Project Racing to the DrawRace 2 experience the market research showed
is both loved (Metacritic 88) and unserved today: the **manual turbo** — the
one real-time input layered on the draw-then-replay race — and a **realistic
visual style** (photoreal asphalt, grass, trackside) replacing the cartoon
Kenney look. Research base: `reports/Serie DrawRace storia e rimozione.md`,
`research_notes/grafica-realistica/*.md`.

## Goals

1. DR2-style manual turbo for the human player in **vs COMPUTER** mode:
   - a turbo METER charges while the car is braking/cornering (speed held
     below the corner limit), drains when fired;
   - fired on a straight/corner exit → strong temporary boost;
   - fired while still deep in a corner (high curvature + high slide) →
     **spin-out**: the car loops once and loses speed (time penalty, DR2's
     risk/reward).
   - AI cars use a deterministic auto-turbo heuristic (fire when lookahead
     curvature is low and meter ≥ threshold) in every mode, so races stay fair.
2. Realistic rendering (TrackView v4), approach A (textured ribbon):
   - ground: seamless photoreal grass (ambientCG `Grass004`, CC0);
   - road: Poly Haven `asphalt_track` (CC0, made for race tracks) as a
     TileSprite clipped by a geometry-mask ribbon along the existing
     centerline (same technique as the old dirt road);
   - kerbs: procedural red/white stripes along the outer edge of corner
     arcs; start/finish line + grid slots: procedural paint (white decals
     over the asphalt);
   - trackside: realistic top-down PNGs rendered with the existing one-off
     three.js pipeline from vetted models — Poly Haven CC0 photoscanned
     trees; Sketchfab "Race Track Assets Pack" (CC-BY: tyre walls, barriers,
     cones), "F1 Pit Garage" (CC-BY), grandstand modules; service cars from
     Unlucky Studio top-down pack (CC0);
   - cars: realistic top-down sprites (Unlucky Studio CC0 as base; if they
     read poorly at 31px, render Sketchfab CC0 cars de-badged/recolored);
   - everything static baked into one RenderTexture (current pattern);
     existing skidmark layer stays on top.
3. Licensing hygiene: all assets CC0 or CC-BY; a `CREDITS.md` in the repo
   with the exact attribution list from the research notes, linked from the
   settings screen as a "CREDITS" text panel.

## Non-goals

- World League / any online or account feature (needs a backend).
- Career/medal progression (next iteration).
- Turbo in HOTSEAT (decided: one device = one button; hotseat races have no
  human turbo, AI cars still use theirs — [user decision]).
- New circuit layouts or non-90° curves (the ribbon enables them later; the
  three grid circuits stay as-is logically).
- Audio.

## Anti-goals

- Breaking determinism for non-human cars: the AI turbo heuristic must be a
  pure function of car/track state (no randomness), so dev hooks (`__smoke`,
  `__jitterTest`) and rankings stay reproducible. The human turbo is
  real-time input by design — that's the point of DR2.
- Shipping any asset whose license is unverified or viral. Unity Asset
  Store assets are excluded (EULA), meye.dk trees excluded (unclear terms).
- Branded car models with badges/liveries visible (trademark risk):
  de-badge/recolor in the render pipeline.

## Constraints

- No new npm dependencies; three.js only inside the throwaway render page
  (as in the kit pipeline, not committed).
- Mobile perf: textures at 1K (2K only if 1K visibly tiles), all static
  art baked once; no per-frame cost added beyond the turbo HUD.
- Physics constants live in `src/config/constants.ts` (new `TURBO` block);
  draw/AI/ranking pipelines untouched except where turbo plugs in.
- The asset pipeline downloads sources once, renders PNGs into
  `public/assets/real/`, and records each file's source URL + license in
  `CREDITS.md`. Downloads are fetched into the scratchpad, never committed.
- Sketchfab models require a login to download: the USER downloads them
  (glTF format) and drops them into `~/Downloads/drawrace-3d/` [user
  decision]; the builder consumes them from there. Direct-download sources
  (Poly Haven, ambientCG, OpenGameArt) are fetched by the builder. If a
  Sketchfab file is missing at build time, its deco degrades to the
  procedural fallback and the gap is reported, not guessed around.

## Approaches considered

- **A. Textured ribbon + rendered surroundings (chosen)** — photoreal
  tileable textures masked along the centerline; trackside from one-off
  top-down renders of CC0/CC-BY 3D models. Reuses two proven in-repo
  techniques (geometry-mask road, three.js render pipeline). Research
  confirmed no realistic tile packs exist, so this is also the only
  realistic option that doesn't require authoring art by hand.
- **B. Realistic per-piece tiles** — rejected: no such free packs exist
  (verified across OGA/itch/ambientCG/Poly Haven); would mean hand-making
  ~6 tile PNGs and staying locked to 90° grid corners.
- **C. Hybrid ribbon+tiles** — rejected: double rendering paths, no upside.
- Turbo-in-hotseat options (two half-screen buttons / auto-only) rejected
  with the user; vs-CPU-only chosen.

## Design

### 1. Turbo (core, `src/core/CarSim.ts` + `src/config/constants.ts`)

New `TURBO` tuning block: `chargeRate` (per second while braking/cornering),
`drainTime` (s of boost per full meter), `boostAccel`, `boostMaxSpeedMult`,
`spinCurvMin` + `spinSlideFrac` (fire thresholds that cause a spin),
`spinDuration`, `spinSpeedMult`, plus AI: `aiFireCharge`, `aiLookaheadPx`,
`aiCurvMax`.

Car gains: `turboCharge` (0..1, public for HUD), `turboActive`,
`spinTimer`.

**Charging** [builder-check call #3]: charge += chargeRate·dt whenever the
car is ON-track AND (decelerating this tick OR local |curvature| ≥
`CAR.cornerSlideMin`) — i.e. braking and cornering both feed the meter, as
DR2 reviews describe; cruising a straight gives nothing.

**Firing** — `fireTurbo()` (public): if local |curvature| ≥ spinCurvMin →
**spin** outright (spinTimer = spinDuration; during spin: dir rotates a
full 2π over the timer, speed clamped to spinSpeedMult·minSpeed, charge
zeroed). Else **boost**: turboActive until the meter drains; while active,
accel uses boostAccel and the speed cap is boostMaxSpeedMult·(current
effective target), overriding the corner cap.

**Cornering while boosted** [builder-check call #2]: while turboActive, the
slide/drift excess is computed from the car's ACTUAL speed vs cornerMax
(not the drawn target speed) — so boosting into any corner produces real
slides even on a cleanly drawn line, and the spec's "boosting kills your
cornering" holds mechanically. Outside boost, physics are unchanged (drawn
target drives slides, as today).

AI (`RaceEngine` step or CarSim update when `kind==='ai'`): fire when
`turboCharge ≥ aiFireCharge` and max |curvature| over the next
`aiLookaheadPx` of trajectory < `aiCurvMax`. Pure function, deterministic.

Human input: RaceScene adds a right-thumb TURBO button (visible only when
`config.mode === 'ai'` and the human car exists): big circular button,
bottom-right, with a radial/vertical charge bar. Pointer-down fires
`car.fireTurbo()`. Button dims when charge below a minimum.

Verification: new dev hook `__turboTest()` — scripted scenarios on circuit
0 asserting (a) charge accumulates while braking/cornering on-track,
(b) boost raises speed above the unboosted cap on a straight, (c) firing
mid-hairpin spins and costs a clearly measurable time vs an identical
no-fire control run (≥ 1s) [builder-check call #4: the spin keeps the car
rolling slowly, so the loss bound is empirical, not spinDuration],
(d) AI with turbo beats the same AI without turbo (sanity),
(e) `__smoke`/`__jitterTest` unchanged-deterministic.

### 2. Realistic rendering (TrackView v4 + asset pipeline)

One-off pipeline (throwaway, scratchpad): download the vetted sources
(exact URLs in `research_notes/grafica-realistica/*.md` RECOMMENDED PICKS),
render 3D models top-down with the three.js page pattern from the kit
pipeline, downscale textures to 1K, output to `public/assets/real/`:
`asphalt.jpg`, `grass.jpg`, `gravel.jpg` (tileables); `tree1..4.png`,
`tyrewall.png`, `barrier.png`, `grandstand.png`, `pit.png`, `cone.png`
(alpha sprites); `car-{yellow,green,blue,red}.png` (realistic top-down,
de-badged). Measured px/world-unit recorded in `src/config/real.ts`.

TrackView v4 (replaces v3's tile stamping; circuits' logical grid and
`CircuitLayout` stay):
- grass TileSprite full screen (depth -50);
- road: asphalt TileSprite clipped by the centerline ribbon mask (width =
  2·halfWidth), over a dark edge stroke (as the old dirt road);
- kerbs: for each corner arc in the layout, stroke the OUTER edge with
  alternating red/white dashes (procedural Graphics);
- start/finish + grid slots: procedural white paint (checkered band already
  exists as code — restyle to painted-on-asphalt look, low alpha);
- deco: same `deco` lists in `circuits.ts`, keys remapped to the new
  sprites (grandstand/pit/barriers/tyre walls/trees/cones); tree scatter
  uses the new tree PNGs;
- all baked into one RenderTexture; skidmarks and cars render above as
  today. Kenney assets and `public/assets/kenney|kit` folders are removed
  once nothing references them.

### 3. Credits

`CREDITS.md` at repo root: per-asset source, author, license (CC-BY items
require it; CC0 listed anyway). SettingsScene gains a CREDITS button that
shows a simple scrollable text overlay reading a hardcoded summary.

## What's left to the builder

- Exact tuning values in `TURBO` (spec gives the knobs, feel-tuning via the
  established preview_eval loop).
- Final pick among the vetted tree/car candidates based on how each reads
  at game scale (the research notes list alternates).
- Kerb dash length/width aesthetics; grid-slot paint layout.
- Whether gravel runoff strips are added outside corner kerbs (nice-to-have
  if it reads well; skip if noisy).

## Verification bar

`npx tsc --noEmit` + `npm run build` clean; hooks `__circuitTest`,
`__smoke(0..2)`, `__jitterTest`, `__elimTest`, `__recorderTest`,
`__turboTest` all green; screenshots of all three circuits (draw + race)
showing the realistic art, kerbs, turbo button + meter in a vs-CPU race,
and a spin-out; finish parking stays on asphalt; CREDITS.md complete.
