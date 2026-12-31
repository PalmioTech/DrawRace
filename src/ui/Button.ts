/**
 * Large, touch-friendly neon button: gradient fill, glowing accent border,
 * display-font label, press + selected states. Returns a container with a
 * `setSelected` helper for toggle groups.
 */
import Phaser from 'phaser';
import { COLORS } from '../config/constants';
import { hex, bodyStyle } from './theme';

export interface Button extends Phaser.GameObjects.Container {
  setSelected(on: boolean): void;
}

export function makeButton(
  scene: Phaser.Scene,
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  onClick: () => void,
  accent: number = COLORS.trackBorder,
): Button {
  const g = scene.add.graphics();
  const text = scene.add
    .text(0, 0, label, bodyStyle(Math.min(30, h * 0.42), COLORS.textDark, '700'))
    .setOrigin(0.5);
  text.setLetterSpacing?.(1);

  const container = scene.add.container(x, y, [g, text]) as Button;
  container.setSize(w, h);

  // DR2 look: glossy light card normally; vivid red glossy slab when selected
  // or when the button's accent IS the red (primary actions like START).
  const isPrimary = accent === COLORS.red || accent === COLORS.accent;
  let selected = false;
  const r = Math.min(14, h * 0.26);
  const redraw = (pressed: boolean) => {
    const filled = selected || isPrimary;
    g.clear();
    // Drop shadow slab.
    g.fillStyle(0x000000, 0.18);
    g.fillRoundedRect(-w / 2 + 3, -h / 2 + 4, w, h, r);
    if (filled) {
      g.fillGradientStyle(COLORS.red, COLORS.red, COLORS.redDark, COLORS.redDark, 1);
      g.fillRoundedRect(-w / 2, -h / 2, w, h, r);
      g.fillStyle(0xffffff, pressed ? 0.08 : 0.22); // gloss
      g.fillRoundedRect(-w / 2, -h / 2, w, h / 2, r);
      g.lineStyle(2.5, COLORS.redDark, 1);
    } else {
      g.fillGradientStyle(0xfdfcf9, 0xfdfcf9, 0xd9dade, 0xd9dade, 1);
      g.fillRoundedRect(-w / 2, -h / 2, w, h, r);
      g.fillStyle(0xffffff, pressed ? 0.1 : 0.35); // gloss
      g.fillRoundedRect(-w / 2, -h / 2, w, h / 2, r);
      g.lineStyle(pressed ? 3.5 : 2.5, accent === COLORS.panelBorder ? COLORS.panelBorder : accent, 0.95);
    }
    g.strokeRoundedRect(-w / 2, -h / 2, w, h, r);
    text.setColor(hex(filled ? COLORS.textPrimary : COLORS.textDark));
    if (filled) text.setShadow(0, 2, '#00000055', 2);
    else text.setShadow(0, 0, '#000000', 0);
  };
  redraw(false);

  // Generous padded hit area (fat fingers), and fire on pointerDOWN: firing on
  // pointerup drops taps on touch — the press tween shrinks the container (hit
  // area shrinks with it) and the finger always shifts a few px, so the up
  // event often lands outside and the click was lost.
  const pad = 14;
  container.setInteractive(
    new Phaser.Geom.Rectangle(-w / 2 - pad, -h / 2 - pad, w + pad * 2, h + pad * 2),
    Phaser.Geom.Rectangle.Contains,
  );

  const press = (down: boolean) => {
    redraw(down);
    scene.tweens.add({ targets: container, scale: down ? 0.95 : 1, duration: 80, ease: 'Quad.Out' });
  };

  container.on('pointerdown', () => {
    press(true);
    onClick();
  });
  container.on('pointerup', () => press(false));
  container.on('pointerout', () => press(false));

  container.setSelected = (on: boolean) => {
    selected = on;
    redraw(false);
  };

  return container;
}
