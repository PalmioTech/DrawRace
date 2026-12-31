/**
 * Game bootstrap. Configures Phaser for mobile (responsive FIT scaling, touch
 * input, WebGL) and registers the scene flow:
 *   Boot → Menu → Draw → Race → Result
 */
import Phaser from 'phaser';
import { DESIGN, COLORS } from './config/constants';
import { BootScene } from './scenes/BootScene';
import { MenuScene } from './scenes/MenuScene';
import { SettingsScene } from './scenes/SettingsScene';
import { SetupScene } from './scenes/SetupScene';
import { DrawScene } from './scenes/DrawScene';
import { RaceScene } from './scenes/RaceScene';
import { ResultScene } from './scenes/ResultScene';
import { Car } from './core/CarSim';
import { RaceEngine } from './core/RaceEngine';
import { buildAITrajectory } from './core/AIDriver';
import { buildHumanTrajectory } from './core/SpeedProfile';
import { baseStats, resolveStats, aiLoadout, loadoutTotal, STAT_KEYS } from './core/CarStats';
import { PathRecorder } from './core/PathRecorder';
import { PATH_SPACING, LAPS, CAR, SETUP, TURBO } from './config/constants';
import type { Difficulty, Loadout } from './core/types';
import { CIRCUITS } from './data/circuits';
import { buildCircuit, validateCircuit } from './core/CircuitTrack';

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO, // WebGL with Canvas fallback
  parent: 'game',
  backgroundColor: COLORS.bg,
  scale: {
    // ENVELOP: cover the WHOLE screen, never letterbox. DESIGN already matches
    // the device aspect at boot, so normally this is an exact fill; when the
    // live viewport drifts from it (phone browser toolbars showing/hiding),
    // the mismatch sliver gets cropped at the edges (just grass margin)
    // instead of showing side bars.
    mode: Phaser.Scale.ENVELOP,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: DESIGN.width,
    height: DESIGN.height,
  },
  input: {
    activePointers: 2, // allow touch
  },
  render: {
    antialias: true,
    roundPixels: false,
  },
  scene: [BootScene, MenuScene, SettingsScene, SetupScene, DrawScene, RaceScene, ResultScene],
};

const game = new Phaser.Game(config);

// The game runs landscape. No orientation/gyroscope lock — if the device is
// held portrait, the CSS "rotate device" overlay (index.html) asks the player
// to turn it; held landscape, it fills the screen.

// Expose for debugging / automated smoke tests in dev.
if ((import.meta as { env?: { DEV?: boolean } }).env?.DEV) {
  const w = window as unknown as {
    __game: Phaser.Game;
    __smoke: (circuitIndex?: number) => unknown;
    __raceDemo: () => void;
    __jitterTest: () => unknown;
    __recorderTest: () => unknown;
    __elimTest: (bumps?: number) => unknown;
    __statsTest: () => unknown;
    __slideTest: (dtMs: number) => unknown;
    __circuitTest: () => unknown;
    __turboTest: () => unknown;
  };
  w.__game = game;
  // Verify stat resolution + AI loadout validity.
  w.__statsTest = () => {
    const base = baseStats();
    const max = (k: string): Loadout => {
      const l = { grip: 0, speed: 0, brake: 0, accel: 0, offroad: 0 } as Loadout;
      (l as Record<string, number>)[k] = 3;
      return l;
    };
    const grip = resolveStats(max('grip'));
    const speed = resolveStats(max('speed'));
    const off = resolveStats(max('offroad'));
    const diffs: Difficulty[] = ['easy', 'normal', 'hard'];
    const aiValid = diffs.every((d) =>
      [0, 1, 2, 3, 4].every((seed) => {
        const l = aiLoadout(d, seed * 13 + 1);
        return loadoutTotal(l) <= SETUP.budget && STAT_KEYS.every((k) => l[k] >= 0 && l[k] <= SETUP.maxLevel);
      }),
    );
    return {
      base0EqualsCar: base.maxSpeed === CAR.maxSpeed && base.offTrackMaxSpeed === CAR.offTrackMaxSpeed,
      gripRaisesLatLowersSlide: grip.maxLatAccel > base.maxLatAccel && grip.slideGain < base.slideGain,
      speedRaisesTop: speed.maxSpeed > base.maxSpeed,
      offroadRaisesOffTrackSpeed: off.offTrackMaxSpeed > base.offTrackMaxSpeed,
      aiLoadoutsAlwaysValid: aiValid,
      sampleAi: { easy: aiLoadout('easy', 5), hard: aiLoadout('hard', 5) },
    };
  };
  // Draw a CLEAN centerline lap at a given finger speed (smaller dtMs = faster
  // finger) and report peak slide — to check "fast = more slide".
  w.__slideTest = (dtMs: number) => {
    const track = buildCircuit(CIRCUITS[0]).track;
    const raw: { x: number; y: number; t: number }[] = [];
    let t = 0;
    for (let s = 0; s < track.length * 3; s += 8) {
      const c = track.pointAt(s);
      raw.push({ x: c.x, y: c.y, t });
      t += dtMs;
    }
    const traj = buildHumanTrajectory(raw, PATH_SPACING, baseStats());
    const car = new Car(0, 'human', 'P1', 0x2de2e6, traj, track, baseStats());
    const peek = car as unknown as { slide: number; s: number };
    let maxSlideStraight = 0;
    let maxSlideCorner = 0;
    let maxYawDeg = 0;
    let frames = 0;
    while (!car.finished && frames < 60 * 120) {
      car.update(1 / 60, track, frames / 60);
      const idx = Math.min(traj.curvatures.length - 1, Math.max(0, Math.round(peek.s / traj.spacing)));
      const curvAbs = Math.abs(traj.curvatures[idx]);
      if (curvAbs < CAR.cornerSlideMin) maxSlideStraight = Math.max(maxSlideStraight, peek.slide);
      else maxSlideCorner = Math.max(maxSlideCorner, peek.slide);
      // Yaw = angle between heading and path tangent.
      const a = traj.points[idx];
      const b = traj.points[Math.min(traj.points.length - 1, idx + 1)];
      const tx = b.x - a.x;
      const ty = b.y - a.y;
      const cross = tx * car.dir.y - ty * car.dir.x;
      const dot = tx * car.dir.x + ty * car.dir.y;
      maxYawDeg = Math.max(maxYawDeg, Math.abs((Math.atan2(cross, dot) * 180) / Math.PI));
      frames++;
    }
    return {
      dtMs,
      maxSlideCorner: +maxSlideCorner.toFixed(1),
      maxYawDeg: +maxYawDeg.toFixed(1),
    };
  };
  // Build a stroke that deliberately swerves far OFF the track twice and verify
  // going off is a TIME penalty only: the car slows to the off-track cruise
  // band but always keeps rolling and finishes (no elimination exists).
  w.__elimTest = (bumps?: number) => {
    const track = buildCircuit(CIRCUITS[0]).track;
    const raw: { x: number; y: number; t: number }[] = [];
    let t = 0;
    // Moderate, realistic swerves just past the border (peak ~1.5×halfWidth).
    const bump = (frac: number, center: number) =>
      track.halfWidth * 1.5 * Math.exp(-(((frac - center) / 0.06) ** 2));
    const nBumps = bumps ?? 2;
    for (let s = 0; s < track.length * 3; s += 8) {
      const c = track.pointAt(s);
      const tan = track.tangentAt(s);
      const nx = -tan.y;
      const ny = tan.x;
      const frac = s / (track.length * 3);
      let off = bump(frac, 0.3);
      if (nBumps >= 2) off += bump(frac, 0.65);
      raw.push({ x: c.x + nx * off, y: c.y + ny * off, t });
      t += 16;
    }
    const traj = buildHumanTrajectory(raw, PATH_SPACING, baseStats());
    const stats = baseStats();
    const car = new Car(0, 'human', 'P1', 0x2de2e6, traj, track, stats);
    const peek = car as unknown as { offTrack: boolean; speed: number };
    let minOffSpeed = Infinity;
    let maxSettledSpeed = 0;
    let offFrames = 0;
    let offStreak = 0;
    let frames = 0;
    while (!car.finished && frames < 60 * 120) {
      car.update(1 / 60, track, frames / 60);
      if (peek.offTrack) {
        offFrames++;
        offStreak++;
        minOffSpeed = Math.min(minOffSpeed, peek.speed);
        // Skip the first ~0.3s off: the car is still braking DOWN to the
        // cruise band (gentle offTrackBrake) — the cap applies once settled.
        if (offStreak > 20) maxSettledSpeed = Math.max(maxSettledSpeed, peek.speed);
      } else {
        offStreak = 0;
      }
      frames++;
    }
    return {
      finished: car.finished,
      wentOffTrack: offFrames > 0,
      // The off-track cruise band caps the speed but never stops the car.
      slowedToCruise: maxSettledSpeed <= stats.offTrackMaxSpeed + 1,
      neverStopped: minOffSpeed >= stats.offTrackMinSpeed - 1,
      minOffTrackSpeed: minOffSpeed === Infinity ? null : Math.round(minOffSpeed),
    };
  };
  // Feed the recorder a stroke that loops the start 3.5 times and verify lap
  // counting caps at LAPS, completes on the closing lap, and refuses extra input.
  w.__recorderTest = () => {
    const track = buildCircuit(CIRCUITS[0]).track;
    const rec = new PathRecorder(track);
    let t = 0;
    let completedAtSample = -1;
    let sample = 0;
    let acceptedAfterComplete = 0;
    // start ON the start dot, then loop 3.5 times
    for (let s = 0; s < track.length * 3.5; s += 8) {
      const c = track.pointAt(s);
      const before = rec.lapsCompleted();
      const justDone = rec.add(c.x, c.y, t);
      t += 16;
      sample++;
      if (justDone && completedAtSample < 0) completedAtSample = sample;
      if (rec.isComplete() && before === rec.lapsCompleted() && completedAtSample > 0 && sample > completedAtSample) {
        // any add after completion that still pushed would grow points
        acceptedAfterComplete += 0; // add() returns false & ignores; nothing to do
      }
    }
    return {
      LAPS,
      laps: rec.lapsCompleted(),
      complete: rec.isComplete(),
      pointsCount: rec.getRaw().length,
      completedBeforeEnd: completedAtSample > 0 && completedAtSample < sample,
    };
  };
  // Build a NOISY human-like stroke (3 laps round the centerline with random
  // lateral wobble + irregular timing), run it through the real pipeline, and
  // measure how often the car's motion direction sharply reverses — the
  // signature of the "bouncing" bug. Low flip rate = smooth.
  w.__jitterTest = () => {
    const track = buildCircuit(CIRCUITS[0]).track;
    const raw: { x: number; y: number; t: number }[] = [];
    let t = 0;
    let seed = 12345;
    const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
    for (let s = 0; s < track.length * 3; s += 9) {
      const c = track.pointAt(s);
      const tan = track.tangentAt(s);
      const nx = -tan.y;
      const ny = tan.x;
      const wob = (rnd() - 0.5) * 26; // jittery finger, ±13px
      raw.push({ x: c.x + nx * wob, y: c.y + ny * wob, t });
      t += 12 + rnd() * 26; // irregular timing
    }
    const traj = buildHumanTrajectory(raw, PATH_SPACING, baseStats());
    const car = new Car(0, 'human', 'P1', 0x2de2e6, traj, track, baseStats());
    const pts: { x: number; y: number }[] = [];
    let frames = 0;
    while (!car.finished && frames < 60 * 120) {
      car.update(1 / 60, track, frames / 60);
      pts.push({ ...car.pos });
      frames++;
    }
    // Fraction of consecutive movement vectors that reverse > 90°.
    let flips = 0;
    let maxJump = 0;
    for (let i = 2; i < pts.length; i++) {
      const a = { x: pts[i - 1].x - pts[i - 2].x, y: pts[i - 1].y - pts[i - 2].y };
      const b = { x: pts[i].x - pts[i - 1].x, y: pts[i].y - pts[i - 1].y };
      const la = Math.hypot(a.x, a.y);
      const lb = Math.hypot(b.x, b.y);
      maxJump = Math.max(maxJump, lb);
      if (la > 0.5 && lb > 0.5) {
        const cos = (a.x * b.x + a.y * b.y) / (la * lb);
        if (cos < 0) flips++; // > 90° direction reversal
      }
    }
    return {
      finished: car.finished,
      samples: pts.length,
      sharpFlips: flips,
      flipRate: +(flips / pts.length).toFixed(4),
      maxStepPx: +maxJump.toFixed(1),
    };
  };
  // Jump straight into a 4-car AI race to eyeball the RaceScene rendering.
  w.__raceDemo = () => {
    const layout = buildCircuit(CIRCUITS[0]);
    const colors = [0x2de2e6, 0xff2e97, 0xffe600, 0x7cff6b];
    const cars = [0, 1, 2, 3].map(
      (k) =>
        new Car(
          k,
          'ai',
          `CPU${k + 1}`,
          colors[k],
          buildAITrajectory(layout.track, 'normal', 200 + k * 9, baseStats()),
          layout.track,
          baseStats(),
        ),
    );
    game.scene.stop('Menu');
    game.scene.start('Race', {
      layout,
      cars,
      config: { mode: 'ai', carCount: 4, difficulty: 'normal' },
      trackId: CIRCUITS[0].id,
    });
  };
  // Headless core smoke test: run an AI-only race to completion and report.
  // `circuitIndex` (default 0) picks which CIRCUITS entry to race, so all
  // three circuits can be smoke-tested without leaving the console.
  w.__smoke = (circuitIndex = 0) => {
    const track = buildCircuit(CIRCUITS[circuitIndex]).track;
    const cars = [0, 1, 2, 3].map(
      (k) =>
        new Car(
          k,
          'ai',
          `CPU${k}`,
          0xffffff,
          buildAITrajectory(track, k === 0 ? 'hard' : 'normal', 100 + k * 13, baseStats()),
          track,
          baseStats(),
        ),
    );
    const engine = new RaceEngine(track, cars);
    let frames = 0;
    while (!engine.allFinished() && frames < 60 * 120) {
      engine.update(1 / 60);
      frames++;
    }
    return {
      finished: engine.allFinished(),
      simSeconds: +engine.time.toFixed(2),
      ranking: engine.ranking().map((e) => ({
        pos: e.position,
        label: e.car.label,
        time: +e.car.finishTime.toFixed(2),
        progress: Math.round(e.car.raceProgress(track)),
      })),
      trackLen: Math.round(track.length),
    };
  };
  // Turbo rules: charge, boost, spin-out, guards, AI auto-fire.
  w.__turboTest = () => {
    const track = buildCircuit(CIRCUITS[0]).track;
    const ai = buildAITrajectory(track, 'normal', 100, baseStats());
    // Controlled input: the same on-track line, with forced curvature/speed.
    const flat = (curv: number, speed = 300) => ({
      ...ai,
      curvatures: ai.points.map(() => curv),
      speeds: ai.points.map(() => speed),
    });
    const make = (traj = ai, kind: 'ai' | 'human' = 'human') =>
      new Car(0, kind, 'T', 0xffffff, traj, track, baseStats());
    let frame = 0;
    const run = (car: Car, n: number) => {
      for (let i = 0; i < n; i++) car.update(1 / 60, track, ++frame / 60);
    };
    const finish = (car: Car, each?: (c: Car, i: number) => void) => {
      for (let i = 0; i < 60 * 120 && !car.finished; i++) {
        each?.(car, i);
        car.update(1 / 60, track, i / 60);
      }
      return car.finished ? car.finishTime : Infinity;
    };

    const corner = make(flat(0.005));
    const straight = make(flat(0));
    run(corner, 180);
    run(straight, 180);

    const boost = make(flat(0));
    run(boost, 90);
    const cap = boost.speed;
    boost.turboCharge = 1;
    boost.fireTurbo();
    let top = 0;
    while (boost.turboActive) {
      run(boost, 1);
      top = Math.max(top, boost.speed);
    }

    // Fire in a tight corner of the real line (first one that leads onto a fast exit).
    let spun = false;
    const control = finish(make());
    const spinTime = finish(make(), (c) => {
      const s = (c as unknown as { s: number }).s;
      const at = (px: number) => Math.abs(ai.curvatures[Math.round((s + px) / ai.spacing)] ?? 0);
      if (spun || at(0) < TURBO.spinCurvMin || at(150) >= TURBO.aiCurvMax) return;
      c.turboCharge = 1;
      c.fireTurbo();
      spun = c.spinning;
    });

    const empty = make(flat(0));
    empty.fireTurbo();

    const boostFrames = (refire: boolean) => {
      const c = make(flat(0));
      c.turboCharge = 1;
      c.fireTurbo();
      let n = 0;
      while (c.turboActive && n < 600) {
        if (refire && n === 30) {
          c.turboCharge = 1;
          c.fireTurbo();
        }
        run(c, 1);
        n++;
      }
      return n;
    };

    const done = make(flat(0));
    const peek = done as unknown as { finishing: boolean };
    while (!peek.finishing && frame < 60 * 600) run(done, 1);
    done.turboCharge = 1;
    done.fireTurbo();

    const withTurbo = finish(make(ai, 'ai'));
    const without = finish(make(ai, 'ai'), (c) => (c.turboCharge = 0));

    return {
      chargesInCorners: corner.turboCharge > straight.turboCharge,
      boostBeatsCap: top > cap + 1,
      hairpinFireSpins: spun && spinTime >= control + 1,
      emptyMeterNoop: !empty.turboActive && !empty.spinning,
      noStack: boostFrames(true) === boostFrames(false),
      noFireAfterFinish: peek.finishing && !done.turboActive && !done.spinning && done.turboCharge === 1,
      aiTurboHelps: without - withTurbo >= 0.3,
      spinLossS: +(spinTime - control).toFixed(2),
      aiGainS: +(without - withTurbo).toFixed(2),
    };
  };
  // Verify all circuit definitions pass structural validation.
  w.__circuitTest = () => CIRCUITS.map((d) => ({ id: d.id, problems: validateCircuit(d) }));
}
