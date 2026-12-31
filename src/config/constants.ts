/**
 * Central tuning + theme constants.
 *
 * All gameplay units are in DESIGN PIXELS (the fixed virtual resolution below)
 * and SECONDS. Phaser's Scale.FIT maps design pixels onto the real screen, so
 * physics is resolution-independent.
 *
 * These numbers are intentionally easy to tweak — balancing the feel of the
 * draw-to-race mechanic is mostly about adjusting them.
 */

/**
 * Virtual resolution (LANDSCAPE). Height is fixed (720) so all pixel sizes —
 * cars, fonts, track width — stay consistent; WIDTH is matched to the device's
 * aspect ratio at boot so Phaser's Scale.FIT fills the whole screen with NO
 * letterbox bars (a FIT of a design that already matches the screen aspect is
 * an exact fill). The track stretches to fill the wider area. Falls back to
 * 16:9 when the window size isn't available (build / headless).
 */
function computeDesign(): { width: number; height: number } {
  const H = 720;
  const vw = typeof window !== 'undefined' ? window.innerWidth : 0;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 0;
  if (!vw || !vh) return { width: 1280, height: H };
  // Use the landscape orientation aspect even if the device is held portrait
  // (the CSS overlay asks the user to rotate; the game always runs landscape).
  const long = Math.max(vw, vh);
  const short = Math.min(vw, vh);
  // Clamp to a sane range so an ultrawide desktop doesn't grotesquely stretch
  // the track; every phone aspect lands inside this band → exact edge-to-edge.
  const aspect = Math.min(Math.max(long / short, 1.33), 2.6);
  return { width: Math.round(H * aspect), height: H };
}

export const DESIGN = computeDesign();

/** Number of laps the player must draw (baked into the trajectory). */
export const LAPS = 3;

/** Floating HUD overlay (live times + standings) width. */
export const SIDEBAR_W = 268;

/**
 * Play area the track is fitted into — FULL screen. The HUD floats on top as a
 * semi-transparent overlay (top-left), like an arcade racer. Track geometry is
 * scaled to fill this in Track's constructor, so draw input and race rendering
 * share the same big map.
 */
export const PLAY_AREA = {
  x: 6,
  y: 6,
  w: DESIGN.width - 12,
  h: DESIGN.height - 12,
} as const;

/** Physics simulation step. Fixed timestep → deterministic, stable feel. */
export const SIM = {
  /** seconds per fixed physics tick (60 Hz) */
  dt: 1 / 60,
  /** cap on catch-up steps per frame to avoid spiral-of-death */
  maxStepsPerFrame: 5,
} as const;

/** Spacing (design px) between resampled trajectory nodes. Smaller = smoother. */
export const PATH_SPACING = 7;

/** Car speed limits + acceleration (design px / s, px / s²). */
export const CAR = {
  minSpeed: 110,
  maxSpeed: 620,
  accel: 560,
  brake: 1000,
  /**
   * Lateral grip budget. Max safe speed through a corner of radius R is
   * sqrt(maxLatAccel * R). Lower = must slow more for corners → going fast
   * overshoots more → more slide (fast = risky).
   */
  maxLatAccel: 560,
  /**
   * Lateral slide (px) per px/s of over-speed in a corner. Proportionality to
   * corner sharpness is already inherent: a sharp corner has a low max corner
   * speed, so the same drawn speed produces a larger over-speed → more slide.
   */
  slideGain: 0.26,
  /** Curvature below this counts as a straight → NO slide (just accelerate). */
  cornerSlideMin: 0.004,
  /** Curvature at/above this is a full corner → slide at full strength. */
  cornerSlideFull: 0.007,
  /** Min over-speed (px/s, plus a fraction of corner speed) before any drift. */
  driftSpeedMargin: 16,
  /** Corner-sharpness factor must exceed this for any drift (both conditions). */
  driftCornerMin: 0.12,
  /** How fast the slide builds toward its target (per-second rate). */
  slideEase: 7,
  /** How fast the slide returns to the line when recovering (eased, not snapped,
   * so it doesn't jerk when the drift ends). */
  slideRecover: 9,
  /** Max lateral slide offset (px) — big overcooks can drift right off the track.
   * (Off-track detection uses the clean path point, so a wide slide is visual.) */
  maxSlide: 78,
  /** Max yaw angle (rad) the car rotates while fully sliding (drift look). */
  driftMaxAngle: 0.8,
  /** Finish power-slide duration (s) and lateral arc (px) — the pretty ending. */
  finishDuration: 1.5,
  finishBulge: 40,
  /** Low-pass factor for the rendered position (0..1 per tick). Lower = smoother. */
  renderSmooth: 0.22,
  /** Off-track the car is capped to this speed — slow but never stops.
   * Going off is a TIME penalty only: there is no elimination. */
  offTrackMaxSpeed: 230,
  /** Off-track minimum speed — keeps it rolling, never blocks. */
  offTrackMinSpeed: 160,
  /** Gentler braking when rolling onto grass (so it eases, not slams to a stop). */
  offTrackBrake: 600,
  /** Visual radius of a car. */
  radius: 13,
} as const;

/**
 * Drift feel (inspired by Unity WheelCollider behavior: friction-curve grip
 * falloff + a chassis that overshoots and countersteers). The car still follows
 * its drawn trajectory — this only shapes the lateral slide and the yaw.
 */
export const DRIFT = {
  /** Yaw spring stiffness (rad/s² per rad of error). Higher = snappier kick. */
  yawSpring: 90,
  /** Yaw damping. Underdamped vs the spring → visible overshoot + one
   * countersteer swing on recovery (ζ ≈ 0.34 — dramatic kick). */
  yawDamping: 6.5,
  /** Over-speed (px/s) where tire grip peaks (friction-curve extremum).
   * Beyond it grip falls off: longer, wider slides. */
  extremumExcess: 110,
  /** Extra slide gain at full grip falloff (fraction). */
  gripFalloff: 0.45,
  /** How much slower the slide recovers at full falloff (fraction). */
  recoverPenalty: 0.8,
  /** Skidmarks: rear-axle offset behind car center, half track width (px). */
  skidRearOffset: 18,
  skidHalfTrack: 9,
  /** Skidmark stamp alpha + radius (px). */
  skidAlpha: 0.32,
  skidWidth: 5.5,
} as const;

/** Manual turbo (DR2 style): meter charges braking/cornering; firing it in a
 * tight corner spins the car out. Starting values, to be feel-tuned. */
export const TURBO = {
  chargeRate: 0.22,
  drainTime: 1.6,
  boostAccel: 1400,
  boostMaxSpeedMult: 1.45,
  spinCurvMin: 0.006,
  spinDuration: 1.5,
  spinSpeedMult: 1.0,
  minFireCharge: 0.25,
  aiFireCharge: 0.85,
  aiLookaheadPx: 260,
  aiCurvMax: 0.003,
} as const;

/** Pre-race car setup: point budget + max level per stat. */
export const SETUP = {
  budget: 6,
  maxLevel: 3,
} as const;

/**
 * How each stat level scales the base CAR values. Each value is the fractional
 * change PER LEVEL (level 0 = base car). Tunable.
 */
export const STAT_SCALING = {
  /** Grip: +lat cornering grip, −lateral slide per level. */
  gripLat: 0.18,
  gripSlide: 0.18,
  /** Speed: +top speed per level. */
  speed: 0.1,
  /** Brake: +braking force per level. */
  brake: 0.2,
  /** Accel: +acceleration per level. */
  accel: 0.18,
  /** Offroad (TENUTA): higher off-track cruise speed per level (fraction).
   * (There is no elimination — off-track is purely a speed penalty.) */
  offroad: 0.14,
} as const;

/**
 * Maps finger speed (px/s while drawing) to target car speed.
 * carTarget = clamp(fingerSpeed * gain, minSpeed, maxSpeed)
 */
export const DRAW = {
  speedGain: 0.62,
  /** Moving-average window (samples) to smooth jittery finger speed.
   * Balanced: responsive to deliberate fast/slow, but not stuttery on touch noise. */
  smoothWindow: 7,
  /** Min total drawn length (px) for a stroke to be considered valid. */
  minStrokeLength: 400,
  /** Comet fade: how many recent raw segments stay visible while drawing. */
  fadeSegments: 90,
} as const;

/** Extra geometry smoothing passes for the drawn line (kills jitter). */
export const SMOOTH = {
  /** Moving-average window (points) applied to the resampled path positions. */
  pathWindow: 4,
  /** Moving-average window (points) applied to curvature (stable cornerMax → no slide pulsing). */
  curvatureWindow: 8,
} as const;

/**
 * DrawRace-2-inspired palette (0xRRGGBB): vivid red + glossy light cards +
 * gold/green accents, replacing the old dark "Gran Turismo" theme. Menus are
 * light satin grey; the race HUD is white-bold-with-shadow over the track.
 */
export const COLORS = {
  /** Canvas/base dark (race dim overlays, modal scrims). */
  bg: 0x121316,
  trackFill: 0x3d3938,
  trackBorder: 0x9aa0a8,
  trackCenterline: 0x7d8288,
  startLine: 0xf5f3ee,
  /** White — HUD numbers, text on red banners/buttons. */
  textPrimary: 0xffffff,
  /** Mid grey — sub-labels on the light menu background. */
  textMid: 0x6a6f76,
  /** Dim grey — footers/hints on the light menu background. */
  textDim: 0x5f646b,
  /** Near-black — labels on the light glossy cards. */
  textDark: 0x24262b,
  /** DR2 signature red (banners, selected buttons, titles). */
  red: 0xd2342a,
  redDark: 0x8f1d15,
  /** Gold (medals/records) + turbo charge green. */
  gold: 0xf2b500,
  turboGreen: 0x44d62c,
  /** Primary accent = the red (START/CONFERMA, selections). */
  accent: 0xd2342a,
  /** Per-car colors — matched to the car sprites (yellow, green, blue, red). */
  cars: [0xffe600, 0x6cff5a, 0x3a86ff, 0xff3b3b] as number[],
  /** Draw-line speed gradient endpoints (slow → fast): grey → vivid red. */
  drawSlow: 0x8a929e,
  drawFast: 0xd2342a,
  // --- UI chrome (light satin, career-card style) ---
  bgTop: 0xeceef0,
  bgBottom: 0xc6c9cf,
  grid: 0xd9dbdf,
  /** Card face + border (glossy light). */
  panel: 0xf2f0ea,
  panelBorder: 0xb9bdc4,
  /** Secondary accent (DR2 trackside-wall blue). */
  violet: 0x2d7dd2,
} as const;

/** UI fonts loaded in index.html. */
export const FONT = {
  display: 'Saira',
  body: 'Saira',
} as const;

/** Per-stat accent colors (setup UI), keyed in STAT_KEYS order. */
export const STAT_COLORS: Record<string, number> = {
  grip: 0x0e96a0,
  speed: 0xc79400,
  brake: 0xd3236f,
  accel: 0x2f9e22,
  offroad: 0x7a3fd0,
};

export const CAR_LABELS = ['P1', 'P2', 'P3', 'P4'] as const;

/** Car sprite texture keys, aligned to COLORS.cars order. */
export const CAR_TEXTURES = ['car-yellow', 'car-green', 'car-blue', 'car-red'] as const;

/** On-track car sprite length (px); width derives from the texture aspect. */
export const CAR_SPRITE_LEN = 58;
