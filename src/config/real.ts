/** Realistic sprite pipeline constants (measured, do not guess). Licenses: CREDITS.md. */
export const REAL = {
  /** Sprite render scale: px per meter, identical for every PNG in assets/real
   * (not the tileable JPGs). */
  pxPerUnit: 64,
  /** car-yellow/green PNG height in px (nose UP); car-blue/red are 244. */
  carLenPx: 249,
} as const;
