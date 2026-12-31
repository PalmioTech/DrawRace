/**
 * Shared UI helpers: neon glow (WebGL postFX), animated background, font styles.
 * Keeps the look consistent and removes per-scene boilerplate.
 */
import Phaser from 'phaser';
import { COLORS, DESIGN, FONT } from '../config/constants';

export const hex = (c: number) => '#' + c.toString(16).padStart(6, '0');

type GlowTarget = Phaser.GameObjects.GameObject & {
  postFX?: Phaser.GameObjects.Components.FX;
};

/**
 * Apply a neon glow to a game object (no-op on Canvas fallback where postFX is
 * unavailable). Returns the object for chaining.
 */
export function glow<T extends GlowTarget>(obj: T, color: number, outer = 1.2, inner = 0): T {
  try {
    // Soften globally for the premium (non-neon) look.
    obj.postFX?.addGlow(color, outer * 0.55, inner);
  } catch {
    /* canvas renderer — skip */
  }
  return obj;
}

/** A display-font text style (headings). */
export function displayStyle(
  size: number,
  color: number = COLORS.textPrimary,
  weight: string = '700',
): Phaser.Types.GameObjects.Text.TextStyle {
  return {
    fontFamily: FONT.display,
    fontSize: `${size}px`,
    color: hex(color),
    fontStyle: weight,
  };
}

/** A body-font text style (UI labels). */
export function bodyStyle(
  size: number,
  color: number = COLORS.textPrimary,
  weight: string = '500',
): Phaser.Types.GameObjects.Text.TextStyle {
  return {
    fontFamily: FONT.body,
    fontSize: `${size}px`,
    color: hex(color),
    fontStyle: weight,
  };
}

/**
 * Draw the DR2-style menu background: light satin-grey vertical gradient with
 * a soft diagonal sheen (like the career cards) and a vivid red header band.
 * Call once per scene (in create).
 */
export function addBackground(scene: Phaser.Scene): void {
  const { width: W, height: H } = DESIGN;

  // Satin grey gradient.
  const grad = scene.add.graphics().setDepth(-100);
  grad.fillGradientStyle(COLORS.bgTop, COLORS.bgTop, COLORS.bgBottom, COLORS.bgBottom, 1);
  grad.fillRect(0, 0, W, H);

  // Diagonal glossy sheen across the upper half.
  const sheen = scene.add.graphics().setDepth(-99);
  sheen.fillStyle(0xffffff, 0.16);
  sheen.beginPath();
  sheen.moveTo(0, 0);
  sheen.lineTo(W, 0);
  sheen.lineTo(W, H * 0.18);
  sheen.lineTo(0, H * 0.46);
  sheen.closePath();
  sheen.fillPath();

  // Vivid red header band + thin dark keel line under it.
  const band = scene.add.graphics().setDepth(-98);
  band.fillStyle(COLORS.red, 1);
  band.fillRect(0, 0, W, 10);
  band.fillStyle(COLORS.redDark, 1);
  band.fillRect(0, 10, W, 3);
  // Matching base line at the bottom.
  band.fillStyle(COLORS.panelBorder, 1);
  band.fillRect(0, H - 4, W, 4);
}

/**
 * The DR2 logo mark: double chevron (silver + red), glossy. Drawn at (x, y)
 * = the mark's center-left, ~44px tall.
 */
export function drawChevronLogo(scene: Phaser.Scene, x: number, y: number): void {
  const g = scene.add.graphics().setDepth(5);
  const chev = (ox: number, color: number, edge: number) => {
    g.fillStyle(edge, 1);
    g.beginPath();
    g.moveTo(ox - 2, y - 24);
    g.lineTo(ox + 16, y - 24);
    g.lineTo(ox + 34, y);
    g.lineTo(ox + 16, y + 24);
    g.lineTo(ox - 2, y + 24);
    g.lineTo(ox + 14, y);
    g.closePath();
    g.fillPath();
    g.fillStyle(color, 1);
    g.beginPath();
    g.moveTo(ox, y - 21);
    g.lineTo(ox + 14, y - 21);
    g.lineTo(ox + 30, y);
    g.lineTo(ox + 14, y + 21);
    g.lineTo(ox, y + 21);
    g.lineTo(ox + 14, y);
    g.closePath();
    g.fillPath();
    // gloss on the upper half
    g.fillStyle(0xffffff, 0.3);
    g.beginPath();
    g.moveTo(ox, y - 21);
    g.lineTo(ox + 14, y - 21);
    g.lineTo(ox + 24, y - 8);
    g.lineTo(ox + 2, y - 8);
    g.closePath();
    g.fillPath();
  };
  chev(x, 0xb9bdc4, 0x7e838a); // silver
  chev(x + 24, COLORS.red, COLORS.redDark); // red, overlapping like the logo
}

/**
 * DR2-style event banner: vivid red bar with bold white uppercase text and an
 * optional white sub-panel ("GET READY TO DRAW / Please draw 2 laps"). Scales
 * in, holds, fades out. Returns the container (auto-destroys).
 */
export function showBanner(scene: Phaser.Scene, main: string, sub?: string, holdMs = 1600): void {
  const cx = DESIGN.width / 2;
  const cy = DESIGN.height * 0.3;
  const w = Math.max(430, main.length * 24 + 120);

  const g = scene.make.graphics({ x: 0, y: 0 }, false);
  g.fillStyle(COLORS.redDark, 1);
  g.fillRect(-w / 2 + 4, -30 + 4, w, 60); // drop shadow block
  g.fillStyle(COLORS.red, 1);
  g.fillRect(-w / 2, -30, w, 60);
  g.fillStyle(0xffffff, 0.18); // gloss top half
  g.fillRect(-w / 2, -30, w, 26);
  const title = scene.make
    .text({ x: 0, y: 0, text: main, style: displayStyle(31, COLORS.textPrimary, '800'), add: false })
    .setOrigin(0.5);
  title.setLetterSpacing?.(2);
  title.setShadow(0, 2, '#00000066', 3);

  const parts: Phaser.GameObjects.GameObject[] = [g, title];
  if (sub) {
    const subW = w * 0.82;
    g.fillStyle(0xf5f3ee, 1);
    g.fillRect(-subW / 2, 30, subW, 40);
    const subT = scene.make
      .text({ x: 0, y: 50, text: sub, style: bodyStyle(20, COLORS.textDark, '700'), add: false })
      .setOrigin(0.5);
    parts.push(subT);
  }
  const c = scene.add.container(cx, cy, parts).setDepth(205).setAlpha(0).setScale(0.8);
  scene.tweens.add({ targets: c, alpha: 1, scale: 1, duration: 160, ease: 'Back.Out' });
  scene.time.delayedCall(holdMs, () =>
    scene.tweens.add({ targets: c, alpha: 0, duration: 260, onComplete: () => c.destroy() }),
  );
}
