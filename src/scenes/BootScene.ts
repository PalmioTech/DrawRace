/**
 * Boot scene. Preloads car sprites + track-side art, waits for web fonts, then
 * hands off to the menu.
 */
import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  preload(): void {
    // Realistic asset set (credits: CREDITS.md). Key = filename without extension.
    this.load.setPath('assets/real');
    for (const key of ['car-yellow', 'car-green', 'car-blue', 'car-red', 'tyrewall', 'cone', 'grandstand', 'tree1', 'tree2', 'tree3', 'tree4']) {
      this.load.image(key, `${key}.png`);
    }
    for (const key of ['asphalt', 'grass', 'gravel']) this.load.image(key, `${key}.jpg`);
  }

  async create(): Promise<void> {
    // Wait for the web fonts so text renders in Orbitron/Rajdhani — but never
    // block boot more than a moment (offline / slow CDN falls back gracefully).
    const fonts = Promise.all([
      document.fonts.load('800 32px Saira'),
      document.fonts.load('600 24px Saira'),
      document.fonts.load('400 20px Saira'),
      document.fonts.load('300 20px Saira'),
    ]).catch(() => {});
    const timeout = new Promise((res) => window.setTimeout(res, 1500));
    await Promise.race([fonts, timeout]);

    // Phaser is up and fonts are ready — fade out the HTML loading screen.
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hide');
      window.setTimeout(() => loader.remove(), 500);
    }
    this.scene.start('Menu');
  }
}
