/**
 * Renders the static track scene once into a single CanvasTexture: grass,
 * gravel traps, textured asphalt ribbon, kerbs, start paint, trees and deco.
 *
 * Why a 2D canvas and not RenderTexture + geometry mask: rt.draw() doesn't
 * reliably apply geometry masks, and a live masked TileSprite re-tessellates
 * the ribbon every frame. Canvas strokes with a pattern give the same ribbon,
 * antialiased, for one textured quad per frame.
 *
 * Depth: baked canvas (-50) < drawn line (10) < cars (25).
 */
import Phaser from 'phaser';
import type { CircuitLayout, PiecePlacement } from '../core/CircuitTrack';
import { REAL } from '../config/real';
import { DESIGN } from '../config/constants';

const KEY = 'track-bg';
/** Display scale of the tileable 1024px JPGs. */
const TILE_SCALE = { grass: 0.25, asphalt: 0.3, gravel: 0.14 };
const KERB_W = 10;
const KERB_DASH = 24;
/** Sprite PNGs share one px/m, but at true scale the small props vanish on a
 * phone: exaggerate them (cone 0.44 m, bleacher module 3.1 m). */
const BOOST: Record<string, number> = { cone: 2.2, grandstand: 2, tyrewall: 0.85 };

/** Tiny seeded PRNG (mulberry32) so scenery is varied but stable per build. */
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function drawTrack(scene: Phaser.Scene, layout: CircuitLayout): void {
  const { width: W, height: H } = DESIGN;
  const { track, cellPx, cornerArcs } = layout;
  const hw = track.halfWidth;

  if (scene.textures.exists(KEY)) scene.textures.remove(KEY);
  const tex = scene.textures.createCanvas(KEY, W, H)!;
  const ctx = tex.context;
  const source = (key: string) => scene.textures.get(key).getSourceImage() as HTMLImageElement;
  const pattern = (key: keyof typeof TILE_SCALE) => {
    const p = ctx.createPattern(source(key), 'repeat')!;
    p.setTransform(new DOMMatrix().scale(TILE_SCALE[key]));
    return p;
  };

  ctx.fillStyle = pattern('grass');
  ctx.fillRect(0, 0, W, H);

  const strokeArc = (arc: (typeof cornerArcs)[number], radius: number) => {
    ctx.beginPath();
    ctx.arc(arc.k.x, arc.k.y, radius, arc.a0, arc.a1, arc.a1 < arc.a0);
    ctx.stroke();
  };

  // Gravel traps outside every corner (muted so they don't compete with the road).
  ctx.lineWidth = 28;
  ctx.strokeStyle = pattern('gravel');
  for (const arc of cornerArcs) strokeArc(arc, arc.r + hw + 18);
  ctx.strokeStyle = 'rgba(150,146,136,0.45)';
  for (const arc of cornerArcs) strokeArc(arc, arc.r + hw + 18);

  // Road: dark edge, then the asphalt ribbon over it.
  const road = new Path2D();
  track.center.forEach((p, i) => (i ? road.lineTo(p.x, p.y) : road.moveTo(p.x, p.y)));
  road.closePath();
  ctx.lineJoin = 'round';
  ctx.lineWidth = 2 * hw + 10;
  ctx.strokeStyle = '#2a2a2c';
  ctx.stroke(road);
  ctx.lineWidth = 2 * hw;
  ctx.strokeStyle = pattern('asphalt');
  ctx.stroke(road);

  // Red/white kerbs on the outside of each corner.
  ctx.lineWidth = KERB_W;
  for (const arc of cornerArcs) {
    const radius = arc.r + hw - KERB_W / 2;
    ctx.strokeStyle = '#e8e4da';
    strokeArc(arc, radius);
    ctx.strokeStyle = '#b3342b';
    ctx.setLineDash([KERB_DASH, KERB_DASH]);
    strokeArc(arc, radius);
    ctx.setLineDash([]);
  }

  /** Draw in the road's local frame at arc length s: +x = travel, +y = across. */
  const onRoad = (s: number, paint: () => void) => {
    const p = track.pointAt(s);
    const d = track.tangentAt(s);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(Math.atan2(d.y, d.x));
    paint();
    ctx.restore();
  };

  // Checkered start/finish band.
  onRoad(0, () => {
    ctx.globalAlpha = 0.85;
    const rows = 10;
    const sq = (2 * hw) / rows;
    for (let col = 0; col < 2; col++) {
      for (let row = 0; row < rows; row++) {
        ctx.fillStyle = (row + col) % 2 ? '#141414' : '#f2f0ea';
        ctx.fillRect((col - 1) * sq, -hw + row * sq, sq, sq);
      }
    }
  });

  // Grid-slot brackets: two staggered columns behind the line.
  for (let i = 0; i < 4; i++) {
    const side = i % 2 ? 1 : -1;
    onRoad(-(cellPx * 0.55 + i * cellPx * 0.22), () => {
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(242,240,234,0.8)';
      const y = side * hw * 0.42;
      ctx.beginPath();
      ctx.moveTo(-12, y - 17);
      ctx.lineTo(0, y - 17);
      ctx.lineTo(0, y + 17);
      ctx.lineTo(-12, y + 17);
      ctx.stroke();
    });
  }

  // Sprite scale follows the circuit: cellPx/11 screen px per meter (~14, close
  // to the car's own 58px / 3.8m).
  const scale = cellPx / 11 / REAL.pxPerUnit;
  const stamp = (p: PiecePlacement) => {
    const img = source(p.key);
    const s = scale * (BOOST[p.key] ?? 1);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.drawImage(img, (-img.width * s) / 2, (-img.height * s) / 2, img.width * s, img.height * s);
    ctx.restore();
  };

  // Scenery trees: seeded rejection-sampled scatter, clear of road and gravel.
  ctx.globalAlpha = 1;
  const rand = rng(20260921);
  const trees: PiecePlacement[] = [];
  let tries = 0;
  while (trees.length < 26 && tries < 3000) {
    tries++;
    const x = 20 + rand() * (W - 40);
    const y = 20 + rand() * (H - 40);
    if (track.project({ x, y }).dist < hw + cellPx * 0.55) continue;
    if (trees.some((t) => Math.hypot(t.x - x, t.y - y) < 64)) continue;
    trees.push({ key: `tree${1 + Math.floor(rand() * 4)}`, x, y, rot: rand() * Math.PI * 2 });
  }
  trees.forEach(stamp);
  // Off-grid deco can fall past the screen edge (the road nearly fills it):
  // pull it back so at least ~70% stays visible.
  for (const p of layout.deco) {
    const img = source(p.key);
    const s = scale * (BOOST[p.key] ?? 1);
    const side = Math.abs(Math.sin(p.rot)) > 0.7; // quarter-turned
    const mx = (side ? img.height : img.width) * s * 0.35;
    const my = (side ? img.width : img.height) * s * 0.35;
    stamp({ ...p, x: Phaser.Math.Clamp(p.x, mx, W - mx), y: Phaser.Math.Clamp(p.y, my, H - my) });
  }

  tex.refresh();
  scene.add.image(0, 0, KEY).setOrigin(0, 0).setDepth(-50);
}
