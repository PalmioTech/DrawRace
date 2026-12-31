# HANDOFF — Project Racing (draw-to-race mobile game)

Working name **"Project Racing"**. Repo: https://github.com/PalmioTech/DrawRace (branch `main`).

## Goal
Original mobile draw-to-race arcade game (inspired by DrawRace, not a clone). The
player draws a trajectory with their finger; the car replays it. Finger speed =
throttle. Top-down, touch-only, landscape, 60fps. Styled as a **top-down rally**
with realistic textures and top-down renders (`public/assets/real/`),
Reckless-Racing-like.

## Stack & how to run
- **Phaser 3 + TypeScript + Vite**. No React.
- `npm install`, then `npm run dev` (LAN-exposed via `.claude/launch.json` → test on
  phone at `http://<mac-LAN-ip>:5173/`; the Mac IP changes with network — re-check with
  `ipconfig getifaddr en0`). `npm run build` = tsc + vite build.
- Preview/verify in this harness: use `preview_start` (name `dev`), set a landscape
  viewport with `preview_resize` (e.g. 900×460), drive scenes via `preview_eval`.

## Architecture (key files)
- `src/core/` = pure logic, no Phaser. `CarSim.ts` (per-car physics + drift + finish
  anim), `RaceEngine.ts` (fixed-step + ranking), `AIDriver.ts`, `SpeedProfile.ts`
  (finger timing→trajectory), `PathRecorder.ts` (records stroke, counts laps),
  `Geometry.ts`, `Track.ts` (thin polyline wrapper — `project`, `isOnTrack`,
  `pointAt`/`tangentAt`, borders, start line; takes an already-built centerline,
  does no fitting/spline-sampling of its own), `CircuitTrack.ts` (`buildCircuit(def)`
  walks a `CircuitDef`'s 4-connected grid-cell loop into a `CircuitLayout`: the
  `Track` centerline plus `cornerArcs` and circuit `deco`
  placements, derived from cell adjacency, not authored by hand), `CarStats.ts` (setup loadout→stats).
- `src/data/circuits.ts` = the 3 track definitions (`CIRCUITS`: `ovale` easy,
  `esse` medium, `serpente` hard) — each a `CircuitDef` (grid-cell loop, start
  index, trackside `deco` list). Add a track by adding a `CircuitDef` here;
  `validateCircuit` (in `CircuitTrack.ts`) checks structural validity (closed
  4-connected loop, start cell is a straight, etc.) — see `__circuitTest()`.
- `src/scenes/` = Boot → Menu → Setup → Draw → Race → Result. Setup↔Draw ping-pong
  per human via the Phaser **registry** key `raceBuild` (RaceBuild type, carries
  `trackId`). Menu's PISTA row picks the circuit; Draw/Race resolve it from
  `CIRCUITS` by id.
- `src/ui/` = `TrackView.ts` (**v4**: paints a `CircuitLayout` — textured road ribbon,
  kerbs, start paint, trees, deco — once into one canvas texture), `Hud.ts` (circular lap badge + timer + live
  standings overlay), `Button.ts`, `theme.ts` (fonts/glow/colors helpers).
- `src/config/constants.ts` = **all tuning** (CAR physics, DRAW, SMOOTH, SETUP,
  STAT_SCALING, COLORS, PLAY_AREA, fonts). Tune feel here first. `src/config/real.ts`
  = realistic sprite constants (`pxPerUnit`; asset licenses in `CREDITS.md`).
- Specs in `docs/superpowers/specs/` (MVP + car-setup design).

## Current progress (all done + verified)
- Core loop: draw 3 laps (finger-speed throttle) → race → result. Modes: vs Computer
  + local Hotseat. Up to 4 cars.
- **3 selectable grid circuits** (`ovale`/`esse`/`serpente`, easy/medium/hard) built
  from `data/circuits.ts` + `core/CircuitTrack.ts`; menu has a **PISTA row** (one
  button per circuit) above MODE/CARS/AI DIFFICULTY, with a per-track best-time
  label that switches on selection. Selected `trackId` flows through `RaceBuild` →
  Setup → Draw → Race → Result (best time is recorded/read per track).
  Old spline-fitted single-track system (`NEON_LOOP`/`TrackDef`/`data/tracks.ts`,
  `sampleClosedSpline`) is gone.
- Physics: corner speed limit, **drift** (slide + yaw) only on sharp+fast corners,
  off-track = slow cruise, a pure TIME penalty (no elimination; TENUTA stat
  raises the off-track cruise speed). Drift = damped-spring yaw + grip falloff.
- **Finish**: graceful ~1.5s eased power-slide to a **staggered park spot just past the
  finish line, inside the track** (not a hard stop).
- Car **setup** before drawing: 6-point budget across Grip/Speed/Brake/Accel/Offroad
  (`SetupScene`), AI gets auto loadout by difficulty. Saved to localStorage.
- **Car sprites** and all track art in `public/assets/real/`, rotated to heading.
- **Visuals**: `TrackView` v4 paints grass, gravel traps, textured asphalt ribbon
  (stroked from `track.center`), procedural red/white kerbs (from `cornerArcs`), start
  paint, trees and deco once into a single canvas texture (`track-bg`).
- **Art pipeline**: `public/assets/real/` = CC0 tileable textures (1024px JPG) plus
  top-down PNG renders of 3D models at a shared px/m (`REAL.pxPerUnit`), cars nose-up.
  The render page and source models were temporary and are not in the repo; to add a
  sprite, render it top-down at the same scale and credit it. No pit garage sprite.
- **Turbo** (DR2 style; numbers in `TURBO`, logic in `CarSim`): the meter charges while
  braking or cornering on tarmac. Firing (needs >= 25%) boosts above the drawn speed,
  and while boosting the corner slide is computed from the actual speed. Firing where
  curvature is high spins the car for 1.5s. AI auto-fires deterministically (meter
  >= 85% and a clear straight ahead). Human button exists **only vs Computer**, not
  Hotseat.
- Full-screen track; HUD is a floating top-left overlay.
- localStorage save (best times **per track**, settings, last loadout), schema v2.

## What worked
- **Empirical tuning loop**: edit a constant → `preview_eval` a dev test → adjust. The
  dev hooks on `window` (DEV-only, in `src/main.ts`) are the verification backbone:
  `__smoke(circuitIndex = 0)` (AI race on `CIRCUITS[circuitIndex]` — pass 0/1/2 to
  smoke-test each circuit), `__circuitTest` (structural validation of all `CIRCUITS`),
  `__jitterTest` (noisy stroke → flip rate; target ~0), `__slideTest(dtMs)` (slide vs
  finger speed), `__elimTest`, `__statsTest`, `__recorderTest`, `__raceDemo`,
  `__turboTest` (charge, boost, spin-out, guards, AI auto-fire). Use
  these instead of guessing.
- Drift stability: smooth/continuous gates (corner factor × over-speed factor, both
  0..1) + low-pass render position + signed smoothed curvature → no bouncing (flip ~0).
- Baking the static rally scene to a **RenderTexture** fixed render perf (was timing out
  re-drawing hundreds of shapes per frame).
- Finish at the **finish-line crossing count** (debounced), not trajectory end.

## What didn't work (avoid repeating)
- Per-tick slide direction from instantaneous curvature → car bounced L/R. Fixed via
  smoothing + stable slide sign.
- A big curvature multiplier on slide → instant saturation + jitter. Removed.
- Hard on/off drift gate → stutter near threshold. Replaced with continuous gates.
- Finish based on trajectory end → car drifted off past the line. Then "stop at line"
  felt like a hard block; then a too-fast/too-short slide. Final = eased 1.5s arc.
- `screen.orientation.lock` (gyroscope) → dropped; CSS "rotate device" overlay handles
  portrait, game runs landscape.
- Synthetic DOM pointer events in `preview_eval` don't reach Phaser input (no `pageX`);
  to drive UI, `.emit('pointerdown')` directly on the button container (buttons fire on down), or advance the
  engine via `r.engine.update(1/60)` in a loop.
- Headless preview RAF is paused between calls; `scene.start` is deferred — advance with
  `game.loop.step(...)` or take a screenshot to force frames.

## Next steps / open ideas
- Tune feel on a real phone (user iterates often): `CAR.slideGain/maxSlide/driftMaxAngle`,
  `cornerSlideMin/Full`, `driftSpeedMargin/CornerMin`, `maxLatAccel`, `DRAW.speedGain/smoothWindow`,
  AI in `AIDriver.ts` PARAMS. Finish anim: `CAR.finishDuration/finishBulge`.
- Content (post-MVP, see spec "OUT"): campaign/progression, more tracks/biomes, unlockable
  cars, cosmetics, power-ups, track editor, replays, audio.
- Visual polish options the user may want: muted stat colors; more circuits (add a
  `CircuitDef` to `data/circuits.ts`).
- Bundle is ~1.5MB (Phaser) — fine; could code-split later.
- Dev hooks in `main.ts` are DEV-guarded; remove or keep before any production release.

## Notes
- **Asset licensing**: some sprites are CC-BY 4.0, so attribution is mandatory. Keep
  `CREDITS.md` and the in-game overlay (Settings → CREDITS, `CREDITS_TEXT` in
  `SettingsScene.ts`) in sync when adding or swapping assets.
- Git identity for commits in this env: `-c user.name="PalmioTech" -c user.email="dev@pecas.it"`.
- Commit after every change and push to `origin main` immediately (standing rule, no asking). Use the git identity above.
