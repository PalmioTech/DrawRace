/**
 * Race HUD overlay (top-left): a prominent circular LAP badge, the race timer,
 * and live standings (position, car color, label, status), re-sorted each frame.
 */
import Phaser from 'phaser';
import type { RaceEngine } from '../core/RaceEngine';
import { COLORS, LAPS, SIDEBAR_W } from '../config/constants';
import { hex, displayStyle, bodyStyle } from './theme';

interface Row {
  dot: Phaser.GameObjects.Arc;
  pos: Phaser.GameObjects.Text;
  label: Phaser.GameObjects.Text;
  status: Phaser.GameObjects.Text;
}

const X = 14;
const Y = 12;
const W = SIDEBAR_W;
const ROW_H = 40;

export class Hud {
  private lapNum: Phaser.GameObjects.Text;
  private timeText: Phaser.GameObjects.Text;
  private rows: Row[] = [];

  constructor(scene: Phaser.Scene, carCount: number) {
    // DR2 style: no dark panel — bold white text with a hard shadow straight
    // over the track, like the original's "⟳1/2  ⏱23.17" row.
    const shadow = (t: Phaser.GameObjects.Text, blur = 3) => {
      t.setShadow(0, 2, '#000000aa', blur);
      return t;
    };

    // --- Lap: circular-arrow icon + big "1/3" ---
    const icon = scene.add.graphics().setDepth(99);
    icon.lineStyle(5, 0xffffff, 1);
    icon.beginPath();
    icon.arc(X + 22, Y + 26, 14, Phaser.Math.DegToRad(-50), Phaser.Math.DegToRad(230), false);
    icon.strokePath();
    // arrowhead on the arc's open end
    icon.fillStyle(0xffffff, 1);
    icon.fillTriangle(X + 36, Y + 10, X + 42, Y + 22, X + 28, Y + 20);
    icon.lineStyle(0, 0, 0);
    this.lapNum = shadow(
      scene.add.text(X + 48, Y + 26, `1/${LAPS}`, displayStyle(34, COLORS.textPrimary, '800')).setOrigin(0, 0.5).setDepth(100),
    );

    // --- Timer: stopwatch circle + big time ---
    const clock = scene.add.graphics().setDepth(99);
    clock.lineStyle(5, 0xffffff, 1);
    clock.strokeCircle(X + 148, Y + 28, 14);
    clock.lineStyle(4, 0xffffff, 1);
    clock.beginPath();
    clock.moveTo(X + 148, Y + 28);
    clock.lineTo(X + 148, Y + 18);
    clock.strokePath();
    clock.fillStyle(0xffffff, 1);
    clock.fillRect(X + 143, Y + 8, 10, 4); // crown
    this.timeText = shadow(
      scene.add.text(X + 172, Y + 26, '0.00', displayStyle(34, COLORS.textPrimary, '800')).setOrigin(0, 0.5).setDepth(100),
    );

    // --- Standings: light rows, no panel ---
    const listTop = Y + 64;
    for (let i = 0; i < carCount; i++) {
      const y = listTop + i * ROW_H;
      const dot = scene.add.circle(X + 12, y, 8, 0xffffff).setDepth(100);
      dot.setStrokeStyle(2, 0x000000, 0.55);
      const pos = shadow(
        scene.add.text(X + 28, y, '', displayStyle(20, COLORS.textPrimary, '800')).setOrigin(0, 0.5).setDepth(100),
      );
      const label = shadow(
        scene.add.text(X + 56, y, '', bodyStyle(21, COLORS.textPrimary, '700')).setOrigin(0, 0.5).setDepth(100),
      );
      const status = shadow(
        scene.add.text(X + W - 60, y, '', bodyStyle(18, 0xf0efec, '700')).setOrigin(1, 0.5).setDepth(100),
        2,
      );
      this.rows.push({ dot, pos, label, status });
    }
  }

  update(engine: RaceEngine): void {
    this.timeText.setText(engine.time.toFixed(2));

    const ranking = engine.ranking();
    const leader = ranking[0]?.car;
    if (leader) this.lapNum.setText(`${leader.displayLap(LAPS)}/${LAPS}`);

    ranking.forEach((entry, i) => {
      const row = this.rows[i];
      if (!row) return;
      const c = entry.car;
      const status = c.finished ? c.finishTime.toFixed(2) + 's' : `giro ${c.displayLap(LAPS)}`;
      row.pos.setText(`${entry.position}`);
      row.label.setText(c.label);
      row.status.setText(status);
      row.dot.setFillStyle(c.color);
      row.pos.setColor(hex(c.color));
      row.label.setAlpha(1);
    });
  }
}
