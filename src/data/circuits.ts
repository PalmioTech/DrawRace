import type { DecoDef } from '../core/CircuitTrack';

export interface CircuitDef {
  id: string;
  name: string; // menu label, uppercase Italian
  difficulty: 'easy' | 'medium' | 'hard';
  /** Ordered CLOSED loop of 4-connected grid cells [col,row]; travel follows
   * list order; row 0 = top (screen Y grows downward). */
  cells: [number, number][];
  /** Index into cells of the start/finish cell (must be a straight). */
  startIndex: number;
  deco: DecoDef[];
}

export const CIRCUITS: CircuitDef[] = [
  {
    id: 'ovale', name: 'OVALE', difficulty: 'easy', startIndex: 3,
    // 7×4 perimeter ring, travel clockwise (east along the top row).
    cells: [
      [0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],
      [6,1],[6,2],[6,3],
      [5,3],[4,3],[3,3],[2,3],[1,3],[0,3],
      [0,2],[0,1],
    ],
    deco: [
      { key: 'grandstand', cell: [2.5, -0.8] }, { key: 'grandstand', cell: [4.2, -0.8] },
      { key: 'tyrewall', cell: [7.0, 0.2], rot: Math.PI },
      { key: 'tyrewall', cell: [-1.0, 2.8] },
      { key: 'tyrewall', cell: [6.9, 1.5], rot: Math.PI / 2 }, { key: 'tyrewall', cell: [-0.9, 1.5], rot: Math.PI / 2 },
      { key: 'cone', cell: [1.5, 0.6] }, { key: 'cone', cell: [5.5, 2.4] },
    ],
  },
  {
    id: 'esse', name: 'ESSE', difficulty: 'medium', startIndex: 2,
    // 8×4 ring with an S-chicane cut into the bottom straight.
    cells: [
      [0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],
      [7,1],[7,2],[7,3],
      [6,3],[5,3],
      [5,2],[4,2],[3,2],
      [3,3],[2,3],[1,3],[0,3],
      [0,2],[0,1],
    ],
    deco: [
      { key: 'grandstand', cell: [1.5, -0.8] }, { key: 'grandstand', cell: [3.2, -0.8] },
      { key: 'tyrewall', cell: [5.0, -0.8] }, { key: 'tyrewall', cell: [6.1, -0.8] },
      { key: 'tyrewall', cell: [8.0, 1.5], rot: -Math.PI / 2 },
      { key: 'tyrewall', cell: [4.0, 1.2] },
      { key: 'tyrewall', cell: [4.0, 2.9] }, { key: 'tyrewall', cell: [3.4, 1.42] },
      { key: 'cone', cell: [5.2, 2.5] }, { key: 'cone', cell: [3.8, 2.6] },
    ],
  },
  {
    id: 'serpente', name: 'SERPENTE', difficulty: 'hard', startIndex: 13,
    // 8×4 with a top chicane and a bottom double-notch: ten 90° corners.
    cells: [
      [0,0],[1,0],
      [1,1],[2,1],
      [2,0],[3,0],[4,0],[5,0],
      [5,1],[6,1],
      [6,0],[7,0],
      [7,1],[7,2],[7,3],
      [6,3],[5,3],
      [5,2],[4,2],
      [4,3],[3,3],[2,3],
      [2,2],[1,2],
      [1,3],[0,3],
      [0,2],[0,1],
    ],
    deco: [
      { key: 'grandstand', cell: [8.0, 2.0], rot: Math.PI / 2 },
      { key: 'grandstand', cell: [8.0, 1.0], rot: Math.PI / 2 },
      { key: 'cone', cell: [1.5, -0.6] }, { key: 'cone', cell: [6.5, -0.6] },
      { key: 'tyrewall', cell: [3.5, -0.8] }, { key: 'tyrewall', cell: [-1.0, 2.0], rot: Math.PI / 2 },
      { key: 'tyrewall', cell: [1.5, 1.47] }, { key: 'tyrewall', cell: [5.5, 1.47] },
      { key: 'cone', cell: [2.0, 2.5] }, { key: 'cone', cell: [4.5, 1.5] }, { key: 'cone', cell: [6.0, 2.5] },
    ],
  },
];
