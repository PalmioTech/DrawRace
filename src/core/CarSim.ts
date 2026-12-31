/**
 * Single-car arcade physics. The car follows its own Trajectory (which already
 * bakes in all 3 laps) at the requested speed, but is capped by cornering grip:
 * drawing too fast into a tight corner makes the car slide outward and bleed
 * speed (a time penalty, never a hard stop). Off-track surface reduces grip.
 *
 * No car-to-car collisions: each car is independent ("ghost"), ranking is by
 * progress along the track centerline.
 */
import type { Trajectory, Vec2, RacerKind, CarStats } from './types';
import type { Track } from './Track';
import { CAR, DRIFT, LAPS, TURBO } from '../config/constants';
import { perp, normalize, sub, add, scale, segmentsIntersect } from './Geometry';

export class Car {
  readonly id: number;
  readonly kind: RacerKind;
  readonly label: string;
  readonly color: number;
  readonly traj: Trajectory;
  /** Resolved car stats (from the chosen setup). */
  readonly stats: CarStats;

  /** Arc length travelled along the car's own trajectory. */
  s = 0;
  /** Current forward speed (px/s). */
  speed = 0;
  /** Lateral slide offset magnitude (px). */
  slide = 0;
  /** Stable direction (±1) the slide pushes toward (outside of the corner). */
  private slideSign = 1;
  /** Drift yaw as a damped spring (rad + rad/s): the chassis overshoots the
   * slip target and countersteers once on recovery, instead of easing
   * linearly — the Unity-WheelCollider-like kick. */
  private yaw = 0;
  private yawVel = 0;

  /** Render position (centerline-of-path + slide). */
  pos: Vec2;
  /** Facing direction. */
  dir: Vec2 = { x: 0, y: 1 };
  /** Pos/dir at the previous sim step — scenes lerp prev→current by the
   * engine's accumulator fraction so rendering is smooth at any display Hz
   * (no temporal aliasing from 0/1/2 fixed steps per frame). */
  prevRenderPos: Vec2;
  prevRenderDir: Vec2 = { x: 0, y: 1 };

  finished = false;
  finishTime = 0;
  /** Doing the celebratory finish-line power-slide (still moving). */
  private finishing = false;
  private finishDir: Vec2 = { x: 1, y: 0 };
  private finishStart: Vec2 = { x: 0, y: 0 };
  private finishTarget: Vec2 = { x: 0, y: 0 };
  private finishSign = 1;
  private finishProgress = 0;

  private wasOff = false;

  // --- centerline progress (for ranking + lap display) ---
  private centerLap = 0;
  private prevCenterFrac = 0;
  // --- finish-line crossing (authoritative finish) ---
  private crossings = 0;
  private lastCrossS = 0;
  private prevPos: Vec2;
  /** True while the car is sliding above grip this tick (for FX). */
  sliding = false;
  /** True while off the drivable surface this tick (for FX). */
  offTrack = false;

  /** Turbo meter 0..1. */
  turboCharge = 0;
  turboActive = false;
  /** Spinning out after firing the turbo in a tight corner (for FX). */
  spinning = false;
  private boostMeter = 0;
  private spinTimer = 0;

  constructor(
    id: number,
    kind: RacerKind,
    label: string,
    color: number,
    traj: Trajectory,
    track: Track,
    stats: CarStats,
  ) {
    this.id = id;
    this.kind = kind;
    this.label = label;
    this.color = color;
    this.traj = traj;
    this.stats = stats;
    this.pos = traj.points.length ? { ...traj.points[0] } : { x: 0, y: 0 };
    // Face the direction the car will set off in (so sprites point forward on
    // the grid, not toward the start line).
    if (traj.points.length >= 2) this.dir = normalize(sub(traj.points[1], traj.points[0]));
    this.speed = stats.minSpeed * 0.5;
    this.prevPos = { ...this.pos };
    this.prevRenderPos = { ...this.pos };
    this.prevRenderDir = { ...this.dir };
    this.prevCenterFrac = track.project(this.pos).s / track.length;
  }

  /** Sample trajectory position/target-speed/curvature at arc length `s`. */
  private sampleAt(s: number): { p: Vec2; target: number; curv: number; tangent: Vec2 } {
    const t = this.traj;
    const fIdx = s / t.spacing;
    const i = Math.min(t.points.length - 2, Math.max(0, Math.floor(fIdx)));
    const frac = Math.min(1, Math.max(0, fIdx - i));
    const a = t.points[i];
    const b = t.points[i + 1] ?? a;
    const p = { x: a.x + (b.x - a.x) * frac, y: a.y + (b.y - a.y) * frac };
    const target = t.speeds[i] + (t.speeds[i + 1] - t.speeds[i]) * frac;
    const curv = t.curvatures[i] + (t.curvatures[i + 1] - t.curvatures[i]) * frac;
    const tangent = normalize(sub(b, a));
    return { p, target, curv, tangent };
  }

  /** Spend the turbo meter: boost, or spin out if the corner here is too tight. */
  fireTurbo(): void {
    if (this.finishing || this.finished || this.spinning || this.turboActive) return;
    if (this.turboCharge < TURBO.minFireCharge || this.traj.points.length < 2) return;
    if (Math.abs(this.sampleAt(this.s).curv) >= TURBO.spinCurvMin) {
      this.spinning = true;
      this.spinTimer = TURBO.spinDuration;
    } else {
      this.turboActive = true;
      this.boostMeter = this.turboCharge;
    }
    this.turboCharge = 0;
  }

  /** AI fires a charged turbo only with a clear straight ahead (deterministic). */
  private aiTurbo(): void {
    if (this.turboCharge < TURBO.aiFireCharge) return;
    const { curvatures, spacing } = this.traj;
    const from = Math.round(this.s / spacing);
    const to = Math.min(curvatures.length - 1, from + Math.ceil(TURBO.aiLookaheadPx / spacing));
    for (let i = from; i <= to; i++) {
      if (Math.abs(curvatures[i]) >= TURBO.aiCurvMax) return;
    }
    this.fireTurbo();
  }

  /** Advance one fixed timestep. */
  update(dt: number, track: Track, time: number): void {
    this.prevRenderPos = { ...this.pos };
    this.prevRenderDir = { ...this.dir };
    if (this.finished || this.traj.points.length < 2) return;
    if (this.finishing) {
      this.finishDrift(dt, track);
      return;
    }

    if (this.kind === 'ai') this.aiTurbo();

    const st = this.stats;
    const prevSpeed = this.speed;
    const { p, target, curv, tangent } = this.sampleAt(this.s);

    // --- Corner grip limit: vmax = sqrt(latAccel / |curvature|) -----------
    const curvAbs = Math.abs(curv);
    const cornerMax = Math.sqrt(st.maxLatAccel / Math.max(curvAbs, 1e-5));

    // Off-track surface detection with HYSTERESIS: "off" when the clean PATH
    // point crosses the border, back "on" only WELL inside — so a swerve that
    // wiggles across the edge doesn't flicker the state. Going off is purely a
    // TIME penalty (slow cruise): there is no elimination.
    const dCenter = track.project(p).dist;
    const half = track.halfWidth;
    if (!this.wasOff) {
      if (dCenter > half) this.wasOff = true;
    } else if (dCenter < half * 0.6) {
      this.wasOff = false;
    }
    this.offTrack = this.wasOff;
    // Effective target this tick. On track: capped by corner grip. Off track:
    // capped to a slow cruise (grass) — slow but never stopped/blocked.
    const effTarget = this.offTrack
      ? Math.min(target, st.offTrackMaxSpeed)
      : Math.min(target, cornerMax);

    // Drift only when BOTH the steering is sharp AND the speed is well over the
    // corner limit. Otherwise the race stays linear: straights and gentle/well-
    // judged corners produce no slide, just a smooth slow-down to the limit.
    const cornerFactor = Math.max(
      0,
      Math.min(1, (curvAbs - CAR.cornerSlideMin) / (CAR.cornerSlideFull - CAR.cornerSlideMin)),
    );
    // Boosting, the slide comes from the ACTUAL speed, not the drawn one.
    const excess = Math.max(0, (this.turboActive ? this.speed : target) - cornerMax);
    const overMargin = CAR.driftSpeedMargin + cornerMax * 0.06;
    // SMOOTH gates (0..1) instead of on/off, so the drift fades in/out without
    // stuttering near the thresholds.
    const cornerGate = Math.max(0, Math.min(1, (cornerFactor - CAR.driftCornerMin) / (1 - CAR.driftCornerMin)));
    const overGate = Math.max(0, Math.min(1, (excess - overMargin) / overMargin));
    const drift = this.offTrack ? 0 : cornerGate * overGate;
    this.sliding = drift > 0.12;
    // Friction-curve grip falloff: past the extremum over-speed the tires give
    // up progressively — wider slides that recover slower (longer drifts).
    const overFrac = Math.min(1, Math.max(0, excess - DRIFT.extremumExcess) / DRIFT.extremumExcess);
    const slideTarget =
      Math.min(st.maxSlide, excess * st.slideGain * (1 + DRIFT.gripFalloff * overFrac)) * drift;
    // Build up gradually; recovery slows down the harder the tires were let go.
    const recover = CAR.slideRecover / (1 + DRIFT.recoverPenalty * overFrac);
    const rate = slideTarget >= this.slide ? st.slideEase : recover;
    this.slide += (slideTarget - this.slide) * Math.min(1, rate * dt);

    // Accelerate / brake toward the effective target.
    const cap = this.turboActive ? effTarget * TURBO.boostMaxSpeedMult : effTarget;
    if (this.speed < cap) {
      const accel = this.turboActive ? TURBO.boostAccel : st.accel;
      this.speed = Math.min(cap, this.speed + accel * dt);
    } else {
      // Gentle braking onto grass; harder brake when overcooking a corner.
      const brake = this.offTrack ? CAR.offTrackBrake : st.brake * (this.sliding ? 1.9 : 1);
      this.speed = Math.max(cap, this.speed - brake * dt);
    }
    this.speed = Math.max(this.offTrack ? st.offTrackMinSpeed : st.minSpeed, this.speed);
    if (this.spinning) this.speed = TURBO.spinSpeedMult * st.minSpeed;

    if (this.turboActive) {
      this.boostMeter -= dt / TURBO.drainTime;
      if (this.boostMeter <= 0) this.turboActive = false;
    }
    // Braking or cornering on the tarmac charges the meter.
    if (!this.offTrack && (this.speed < prevSpeed || curvAbs >= CAR.cornerSlideMin)) {
      this.turboCharge = Math.min(1, this.turboCharge + TURBO.chargeRate * dt);
    }

    // Advance along the trajectory.
    this.s += this.speed * dt;

    // Stable slide direction: outside of the corner = opposite the turn side.
    if (curvAbs > 1e-4) this.slideSign = -Math.sign(curv);
    const outward = scale(perp(tangent), this.slideSign);
    const wanted = add(p, scale(outward, this.slide));

    // Low-pass the rendered position so any residual noise can't snap the car.
    this.pos = add(this.pos, scale(sub(wanted, this.pos), st.renderSmooth));

    // Drift yaw: damped spring toward the slip target. Underdamped → the nose
    // kicks PAST the target (rear sweeps wide), and on corner exit it swings
    // back through neutral once (countersteer) before settling.
    const yawTarget = (this.slide / st.maxSlide) * CAR.driftMaxAngle * this.slideSign;
    const yawAcc = DRIFT.yawSpring * (yawTarget - this.yaw) - DRIFT.yawDamping * this.yawVel;
    this.yawVel += yawAcc * dt;
    this.yaw += this.yawVel * dt;
    // Spin-out: one full turn on top of the path tangent, instead of drift yaw.
    let heading = this.yaw;
    if (this.spinning) {
      this.spinTimer = Math.max(0, this.spinTimer - dt);
      heading = 2 * Math.PI * (1 - this.spinTimer / TURBO.spinDuration);
      if (this.spinTimer <= 0) this.spinning = false;
    }
    const ca = Math.cos(heading);
    const sa = Math.sin(heading);
    this.dir = { x: tangent.x * ca - tangent.y * sa, y: tangent.x * sa + tangent.y * ca };

    // Update centerline progress for ranking / lap display.
    this.updateProgress(track);

    // Authoritative finish: the LAPS-th FORWARD crossing of the finish line
    // (debounced by distance). Stops the car AT the line, not at the end of the
    // drawn stroke (which overshoots past the line and would drift on).
    if (segmentsIntersect(this.prevPos, this.pos, track.startA, track.startB)) {
      const fwd =
        (this.pos.x - this.prevPos.x) * track.startDir.x +
        (this.pos.y - this.prevPos.y) * track.startDir.y;
      if (fwd > 0 && this.s - this.lastCrossS > track.length * 0.4) {
        this.crossings++;
        this.lastCrossS = this.s;
      }
    }
    this.prevPos = { ...this.pos };

    // Crossed the finish line for the LAPS-th time (or ran out of line): record
    // the time for ranking and kick off a celebratory power-slide to a stop
    // (the car keeps moving and drifts instead of freezing on the line).
    if (this.crossings >= LAPS || this.s >= this.traj.length) {
      this.finishing = true;
      this.turboActive = this.spinning = false;
      this.finishTime = time;
      // Bulge the slide toward the track INTERIOR (the side the car is NOT on),
      // so the celebratory arc curves inward and never off the outer edge.
      const per = perp(track.startDir);
      const lateral =
        (this.pos.x - track.startPos.x) * per.x + (this.pos.y - track.startPos.y) * per.y;
      this.finishSign = lateral > 0 ? -1 : 1;
      this.finishProgress = 0;
      this.finishStart = { ...this.pos };
      // Park spot: ON the track at the finish line, staggered per car so they
      // don't pile up — distinct lateral lane + a step back along the straight.
      this.finishDir = track.startDir;
      const fwd = 26 + this.id * 8;
      const lat = (this.id - 1.5) * track.halfWidth * 0.5;
      this.finishTarget = add(
        track.startPos,
        add(scale(track.startDir, fwd), scale(perp(track.startDir), lat)),
      );
    }
  }

  /**
   * Scripted finish: a graceful power-slide. The car eases (decelerating) from
   * where it crossed the line to a staggered park spot, arcing sideways and
   * yawing into a drift that straightens out as it settles. Looks like a stylish
   * hand-brake stop, ~finishDuration seconds.
   */
  private finishDrift(dt: number, track: Track): void {
    this.offTrack = false;
    this.finishProgress = Math.min(1, this.finishProgress + dt / CAR.finishDuration);
    const t = this.finishProgress;
    const e = 1 - Math.pow(1 - t, 3); // easeOutCubic: enters fast, settles slow
    const arc = Math.sin(t * Math.PI); // 0 → 1 → 0

    // Curved path: lerp start→target plus a lateral bulge that peaks mid-slide.
    const per = perp(this.finishDir);
    const bulge = arc * CAR.finishBulge * this.finishSign;
    this.pos = {
      x: this.finishStart.x + (this.finishTarget.x - this.finishStart.x) * e + per.x * bulge,
      y: this.finishStart.y + (this.finishTarget.y - this.finishStart.y) * e + per.y * bulge,
    };

    // Hard guard: keep the whole finish slide on the drivable surface. If the
    // arc would carry the car past the border, pull it back to the inner edge.
    const proj = track.project(this.pos);
    const maxOff = track.halfWidth - CAR.radius - 2;
    if (proj.dist > maxOff) {
      const c = track.pointAt(proj.s);
      const dir = normalize(sub(this.pos, c));
      this.pos = add(c, scale(dir, maxOff));
    }

    // Yaw kicks into a drift then straightens to face forward at the end.
    const yaw = arc * CAR.driftMaxAngle * 1.7 * this.finishSign;
    const ca = Math.cos(yaw);
    const sa = Math.sin(yaw);
    this.dir = {
      x: this.finishDir.x * ca - this.finishDir.y * sa,
      y: this.finishDir.x * sa + this.finishDir.y * ca,
    };

    this.sliding = t < 0.82;
    this.speed = (1 - e) * 280; // decaying (HUD only)

    if (t >= 1) {
      this.finished = true;
      this.speed = 0;
      this.pos = { ...this.finishTarget };
      this.dir = { ...this.finishDir };
    }
  }

  /** Track-centerline progress with lap wrap detection. */
  private updateProgress(track: Track): void {
    const frac = track.project(this.pos).s / track.length;
    if (this.prevCenterFrac > 0.7 && frac < 0.3) this.centerLap++;
    else if (this.prevCenterFrac < 0.3 && frac > 0.7) this.centerLap = Math.max(0, this.centerLap - 1);
    this.prevCenterFrac = frac;
  }

  /** Monotonic race progress used to rank cars (laps * trackLen + position). */
  raceProgress(track: Track): number {
    return this.centerLap * track.length + this.prevCenterFrac * track.length;
  }

  /** 1-based lap for the HUD (capped at total laps). */
  displayLap(totalLaps: number): number {
    return Math.min(totalLaps, this.centerLap + 1);
  }
}
