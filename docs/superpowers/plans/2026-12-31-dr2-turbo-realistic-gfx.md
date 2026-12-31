# DR2 Turbo + Realistic Graphics Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add DrawRace-2-style manual turbo (human in vs-CPU, deterministic auto-turbo for AI) and replace the cartoon look with photoreal textures (ribbon road) and rendered 3D trackside sprites.

**Architecture:** Turbo is a meter + fire API inside the existing fixed-step `Car` sim (boost overrides the corner cap and recomputes slide from ACTUAL speed; firing in a sharp corner spins). Graphics: a one-off pipeline downloads CC0 textures and renders the user-downloaded Sketchfab glTFs top-down into `public/assets/real/`; TrackView v4 draws grass + masked asphalt ribbon + procedural kerbs/start paint + rendered deco, baked to one RenderTexture. Circuit definitions and `CircuitLayout` stay, extended with corner-arc geometry for kerbs.

**Tech Stack:** Phaser 3 + TypeScript + Vite (no new deps; three.js only in the throwaway pipeline page).

**Spec:** `docs/superpowers/specs/2026-12-31-dr2-turbo-realistic-gfx-design.md`

## Global Constraints

- No new npm dependencies; pipeline page (three.js CDN) never committed.
- No test runner in repo: verification = `npx tsc --noEmit`, `npm run build`, DEV window hooks in `src/main.ts` driven via the browser pane (dev server via `preview_start` name `dev`, NEVER Bash; headless frames need increasing timestamps `g.loop.step(t+=16.7)`; buttons fire on `'pointerdown'`).
- AI turbo must be a pure function of car/track state (determinism: `__smoke`/`__jitterTest` reproducible).
- Textures at 1K (2K only if 1K visibly tiles); all static art baked once.
- Licenses: CC0 or CC-BY only; every shipped asset recorded in `CREDITS.md` (CC-BY: author + model link). No branded badges visible on cars.
- User-downloaded Sketchfab zips are in `~/Downloads/drawrace-3d/` (bleacher_bay, formula_1, peugeot_205, race_track_assets_pack, volkswagen_golf — NOTE: pit garage zip is MISSING: pit deco degrades to tyre-stack/barrier dressing, report it, don't guess).
- Downloaded archives are untrusted: extract each zip into its own fresh scratchpad directory, keep scripts elsewhere, run analysis python with `-I`.
- Commit at the end of every task, push to origin main. Identity `git -c user.name="PalmioTech" -c user.email="dev@pecas.it"`, message ending with `Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>`.

## Review Focus

1. `fireTurbo()` with empty/low meter must be a silent no-op (no boost, no spin, no charge reset) — test in Task 1.
2. `fireTurbo()` while already boosting or spinning must be ignored (no stacking, no meter theft) — test in Task 1.
3. `fireTurbo()` after crossing the finish (finishing/finished) must do nothing — test in Task 1.
4. In HOTSEAT mode no turbo button exists and human cars never fire — check in Task 2.
5. A missing rendered asset (e.g. absent pit zip) must not leave a missing-texture square: BootScene loads exactly the produced files, deco lists reference only produced keys — check in Tasks 3–4.

---

### Task 1: Turbo core (sim + AI + hook)

**Files:**
- Modify: `src/config/constants.ts` (new `TURBO` block)
- Modify: `src/core/CarSim.ts`
- Modify: `src/main.ts` (add `__turboTest` DEV hook)

**Interfaces:**
- Produces (consumed by Task 2):
  - `TURBO` in constants: `{ chargeRate: 0.22, drainTime: 1.6, boostAccel: 1400, boostMaxSpeedMult: 1.45, spinCurvMin: 0.006, spinDuration: 1.1, spinSpeedMult: 1.0, minFireCharge: 0.25, aiFireCharge: 0.85, aiLookaheadPx: 260, aiCurvMax: 0.003 }` (starting values; feel-tuned later via preview).
  - `Car.turboCharge: number` (0..1, public, HUD reads it)
  - `Car.turboActive: boolean` (public)
  - `Car.spinning: boolean` (public, FX)
  - `Car.fireTurbo(): void` — no-op unless `turboCharge >= TURBO.minFireCharge` and not finishing/finished/spinning/turboActive.

- [ ] **Step 1: Implement the TURBO block + Car state/logic in CarSim**

In `Car.update` (normal branch only, not finishDrift):
- charge: on-track AND (speed decreased this tick OR |curv| ≥ `CAR.cornerSlideMin`) → `turboCharge = min(1, turboCharge + TURBO.chargeRate*dt)`.
- `fireTurbo()`: guards above; if local |curv| ≥ `TURBO.spinCurvMin` → spin: `spinning=true`, `spinTimer=TURBO.spinDuration`, `turboCharge=0`; else boost: `turboActive=true`, boost meter = full charge, `turboCharge=0`.
- while spinning: decrement timer; heading = path tangent rotated by `2π·(1 - spinTimer/spinDuration)`; speed forced to `TURBO.spinSpeedMult·st.minSpeed`; when timer ≤ 0 → spinning=false.
- while boosting: drain `dt/TURBO.drainTime·(initial charge)`-style so a full meter lasts `drainTime` s; accel uses `TURBO.boostAccel`; effective speed cap = `boostMaxSpeedMult·effTarget` (overrides corner cap); **slide excess while boosting = max(0, ACTUAL speed − cornerMax)** instead of drawn `target − cornerMax` (spec call #2); boost ends when meter empty.
- AI auto-fire at start of update when `kind==='ai'`: fire if `turboCharge ≥ TURBO.aiFireCharge` and `max |traj.curvatures[i]|` over the next `TURBO.aiLookaheadPx` of arc < `TURBO.aiCurvMax`. Pure function, no randomness.

- [ ] **Step 2: Write the `__turboTest` hook in main.ts (DEV block, existing pattern)**

Scenarios on `buildCircuit(CIRCUITS[0]).track` with `baseStats()`, fixed 1/60 steps, returning booleans:
```ts
{
  chargesInCorners,        // charge after 3s of corner driving > charge after 3s of straight
  boostBeatsCap,           // fire on a straight: max speed during boost > unboosted cap at same point
  hairpinFireSpins,        // fire at |curv|>=spinCurvMin → spinning===true and finish time ≥ control run + 1s
  emptyMeterNoop,          // fireTurbo at charge 0: !turboActive && !spinning
  noStack,                 // fire during active boost: boost end time unchanged
  noFireAfterFinish,       // fireTurbo once finishing: no state change
  aiTurboHelps,            // same AI traj: with auto-turbo finishes ≥0.3s faster than with turbo disabled (temporarily force charge 0)
}
```
(the control-run comparisons build two identical cars and step them side by side; "turbo disabled" = simply never auto-firing by constructing the car and zeroing charge each step from the hook).

- [ ] **Step 3: Verify**

`npx tsc --noEmit` clean. Browser: `__turboTest()` all true; `__smoke(0..2)` finished, times CHANGED vs pre-turbo (AI now boosts) but identical across two consecutive runs (determinism); `__jitterTest().flipRate ≤ 0.001`; `__elimTest()` unchanged-green.

- [ ] **Step 4: Commit + push** (`"DR2 manual turbo core: meter, boost, spin-out, deterministic AI auto-fire"`).

---

### Task 2: Turbo UI (button + meter in RaceScene)

**Files:**
- Modify: `src/scenes/RaceScene.ts`

**Interfaces:**
- Consumes: `Car.turboCharge/turboActive/spinning/fireTurbo()`, `TURBO.minFireCharge`.

- [ ] **Step 1: Add the button**

In `create()`, only when `this.payload.config.mode === 'ai'` and a human car exists: circular button (radius ~56 design px) bottom-right (`DESIGN.width-84, DESIGN.height-84`), depth 210: dark disc + "TURBO" label + a ring-arc meter redrawn in `update()` showing `human.turboCharge` (arc sweep = charge·2π, color shifts dim→bright at `minFireCharge`). `pointerdown` → `human.fireTurbo()`. Button alpha 0.45 below `minFireCharge`, 1 above. Pause overlay must sit above it (it already uses depth 220).

- [ ] **Step 2: Spin FX**

In `renderCars()`: while `car.spinning`, draw the existing slide spark ring every frame (reuse) and stamp skidmarks regardless of `sliding` flag (spin leaves marks).

- [ ] **Step 3: Verify in browser**

vs-CPU race via registry/menu: button visible, meter fills in corners, `pointerdown` on the button mid-straight → visible speed surge (sample `human.speed` before/after via eval); mid-hairpin → spin animation + skid circle. HOTSEAT race: no button in display list (check `scene.children` for the turbo container), human cars' `turboActive` stays false for a full race. Screenshot of the vs-CPU race with meter visible.

- [ ] **Step 4: Commit + push** (`"Turbo button + charge meter (vs COMPUTER), spin FX"`).

---

### Task 3: Realistic asset pipeline (one-off)

**Files:**
- Create: `public/assets/real/*.{jpg,png}` + `CREDITS.md` (repo root)
- Create: `src/config/real.ts`
- Temporary (never committed): scratchpad extraction dirs + `public/real-render.html` + `public/real-models/` (delete before commit)

**Interfaces:**
- Produces: tileables `asphalt.jpg`, `grass.jpg`, `gravel.jpg` (1024², seamless); alpha sprites `tree1..tree4.png`, `tyrewall.png`, `barrier.png`, `cone.png`, `grandstand.png`, `car-yellow/green/blue/red.png`; `src/config/real.ts`:
```ts
export const REAL = {
  pxPerUnit: 128,          // sprite render scale (px per meter of model) — measured, record actual
  carLenPx: <measured>,    // rendered car sprite length in px
} as const;
```
Plus `CREDITS.md` listing every shipped file: source URL, author, license.

- [ ] **Step 1: Fetch tileables (direct downloads, Bash curl)**

From the RECOMMENDED PICKS in `research_notes/grafica-realistica/texture_strade.md`: Poly Haven `asphalt_track` diffuse 2K JPG → downscale to 1024 (`sips -Z 1024`); ambientCG `Grass004` and `Gravel022` 1K color maps. Verify each tiles seamlessly (open a test HTML or just visually check edges with Read after making a 2×2 montage via sips/python -I). Exact download URLs are in the notes; follow Poly Haven/ambientCG API/CDN paths, verify bytes landed (file size > 50KB).

- [ ] **Step 2: Extract + render the Sketchfab/Poly Haven models**

Unzip each `~/Downloads/drawrace-3d/*.zip` into its own fresh scratchpad dir. Download 3-4 Poly Haven tree glTFs (fir/pine/jacaranda — URLs in `asset_contorno.md`). Stage models under `public/real-models/`, write `public/real-render.html` (same pattern as the kit pipeline: three.js CDN, OrthographicCamera straight down, transparent background, bbox-framed canvas at a FIXED px-per-meter for all sprites). Render: 4 trees; from race_track_assets_pack: tyre wall section, concrete barrier, cone; from bleacher_bay: grandstand module; cars: golf + peugeot rendered top-down, de-badged (hide/retexture badge nodes or render at a scale where badges are invisible — verify by Reading the PNG), recolored to yellow/green/blue/red (two silhouettes × two colors each is fine). Extract via `__renderOne` → base64 → files, as before.

- [ ] **Step 3: Visual QA + constants + credits**

Read every produced PNG: trees must read as realistic canopies, cars must read clearly at ~31px on-screen width (downscale a copy to 31px and Read it — if illegible, re-render with stronger key light or pick the F1 model instead). Write `real.ts` with the measured values. Write `CREDITS.md` (CC-BY block: alex20010804, horrd, chabull if used, rimao if used; CC0 block: Poly Haven, ambientCG, Nozich models). Delete `public/real-render.html` + `public/real-models/`.

- [ ] **Step 4: Verify + commit**

`npx tsc --noEmit` clean; `ls public/assets/real` matches the Produces list minus any degraded items (pit garage absent — note in CREDITS.md and report). Commit + push (`"Realistic asset set: CC0 textures + top-down renders, credits"`).

---

### Task 4: TrackView v4 (ribbon road, kerbs, deco remap)

**Files:**
- Modify: `src/core/CircuitTrack.ts` (expose corner arcs)
- Modify: `src/ui/TrackView.ts` (full rewrite of the bake)
- Modify: `src/scenes/BootScene.ts` (load `assets/real/*`, drop kit/kenney loads except pack car PNGs until Step 3 swaps them)
- Modify: `src/data/circuits.ts` (deco keys remap)
- Delete: `public/assets/kenney/`, `public/assets/kit/` (when nothing references them)

**Interfaces:**
- Consumes: Task 3's files + `REAL`.
- Produces: `CircuitLayout.cornerArcs: { k: Vec2; r: number; a0: number; a1: number }[]` (arc center, CENTERLINE radius = cellPx/2, start/end angle, emitted in buildCircuit's corner branch); `drawTrack(scene, layout)` signature unchanged.

- [ ] **Step 1: Expose corner arcs in buildCircuit** (push `{k, r: cellPx/2, a0, a1: a0+sweep}` alongside the existing arc sampling; tsc clean).

- [ ] **Step 2: Rewrite the TrackView bake**

Order into the RenderTexture: (1) grass TileSprite full screen; (2) road: dark edge stroke (lineWidth `2·halfWidth+10`) along `track.center`, then asphalt TileSprite clipped by geometry-mask ribbon (lineWidth `2·halfWidth`) — the old dirt-road technique, mask graphics kept alive; (3) kerbs: for each `cornerArcs` entry, alternating red (0xb3342b)/white (0xe8e4da) dashes stroked along the arc at radius `r + halfWidth − KERB_W/2` (`KERB_W≈10`, dash ≈ 24px arc length, drawn as short thick polyline segments into the bake); (4) start/finish: repaint the existing checkered band at alpha 0.85 + two columns of white grid-slot brackets on the pre-start cell (procedural, replaces roadStartPositions art); (5) deco: remap circuit deco keys — grandStand*→`grandstand`, pitsGarage/pitsOffice→`tyrewall`+`barrier` cluster (pit zip missing), billboard*→`barrier`, light*→skip, tent*→skip, barrier*→`barrier`, pylon→`cone` — scaled via `REAL.pxPerUnit`; (6) tree scatter with `tree1..4`. Gravel: strip outside each kerb arc (gravel TileSprite masked by an arc stroke at radius `r+halfWidth+18`, width 28) — include only if the first screenshot reads clean, else drop (spec leaves it to builder).

- [ ] **Step 3: Cars + cleanup**

BootScene: load `assets/real` car PNGs under the existing `car-yellow/...` keys (RaceScene untouched); `CAR_SPRITE_LEN` stays. Remove all kenney/kit loads; delete both asset folders; grep for stale texture keys.

- [ ] **Step 4: Verify in browser**

`tsc` + `npm run build` clean; hooks all green (`__circuitTest`, `__smoke(0..2)`, `__turboTest`, `__jitterTest`, `__elimTest`, `__recorderTest`); screenshots: all 3 circuits in Draw (realistic road+kerbs legible, drawn line visible on asphalt) and one vs-CPU race (deco, trees, turbo button, skidmarks on asphalt); no missing-texture squares (Review Focus 5); finish parking on asphalt (probe ≤ halfWidth).

- [ ] **Step 5: Commit + push** (`"TrackView v4: photoreal ribbon road, procedural kerbs, rendered trackside"`).

---

### Task 5: Credits UI + docs

**Files:**
- Modify: `src/scenes/SettingsScene.ts`, `HANDOFF.md`

- [ ] **Step 1: CREDITS button in SettingsScene** (below CANCELLA RECORD): opens a depth-300 overlay container — dim rect + scrollable-enough static text (title "CREDITS", the CC-BY attribution lines + "CC0: Poly Haven, ambientCG, Kenney (legacy), Unlucky Studio" + "Ispirato a DrawRace (RedLynx) — nessuna affiliazione") + CHIUDI button. Text content copied from CREDITS.md summary.

- [ ] **Step 2: HANDOFF.md** — update visuals section (TrackView v4 ribbon + real assets + pipeline note), turbo mechanics paragraph, hooks list (+`__turboTest`), asset licensing note.

- [ ] **Step 3: Verify** — tsc/build clean; browser: settings → CREDITS opens/closes; screenshot.

- [ ] **Step 4: Commit + push** (`"Credits screen + handoff docs for turbo/realistic art"`).

---

## Self-review notes

- Spec coverage: turbo core/AI→T1, HUD+hotseat exclusion→T2, pipeline+licensing→T3, rendering v4+kerbs+cleanup→T4, credits+docs→T5. Non-goals untouched. Review Focus items pinned: 1-3→T1 Step 2 assertions, 4→T2 Step 3, 5→T3 Step 4 + T4 Step 4.
- Interfaces consistent: `turboCharge/turboActive/spinning/fireTurbo` (T1→T2); `cornerArcs {k,r,a0,a1}` (T4 internal); `REAL.pxPerUnit/carLenPx` (T3→T4); car texture keys unchanged (T3→T4).
- Pit garage degradation decided (tyrewall+barrier cluster), not left open.
