export const GRID_WIDTH = 10;
export const GRID_HEIGHT = 21;
export const GRID_SIZE = GRID_WIDTH * GRID_HEIGHT;
export const MINI_GRID_WIDTH = 4;
export const MINI_GRID_SIZE = 16;
export const DISPLAY_INDEX = 0;

export const COLORS = ["orange", "red", "purple", "green", "blue"] as const;

export const L_TETROMINO = [
  [1, GRID_WIDTH + 1, GRID_WIDTH * 2 + 1, 2],
  [GRID_WIDTH, GRID_WIDTH + 1, GRID_WIDTH + 2, GRID_WIDTH * 2 + 2],
  [1, GRID_WIDTH + 1, GRID_WIDTH * 2 + 1, GRID_WIDTH * 2],
  [GRID_WIDTH, GRID_WIDTH * 2, GRID_WIDTH * 2 + 1, GRID_WIDTH * 2 + 2],
];

export const Z_TETROMINO = [
  [0, GRID_WIDTH, GRID_WIDTH + 1, GRID_WIDTH * 2 + 1],
  [GRID_WIDTH + 1, GRID_WIDTH + 2, GRID_WIDTH * 2, GRID_WIDTH * 2 + 1],
  [0, GRID_WIDTH, GRID_WIDTH + 1, GRID_WIDTH * 2 + 1],
  [GRID_WIDTH + 1, GRID_WIDTH + 2, GRID_WIDTH * 2, GRID_WIDTH * 2 + 1],
];

export const T_TETROMINO = [
  [1, GRID_WIDTH, GRID_WIDTH + 1, GRID_WIDTH + 2],
  [1, GRID_WIDTH + 1, GRID_WIDTH + 2, GRID_WIDTH * 2 + 1],
  [GRID_WIDTH, GRID_WIDTH + 1, GRID_WIDTH + 2, GRID_WIDTH * 2 + 1],
  [1, GRID_WIDTH, GRID_WIDTH + 1, GRID_WIDTH * 2 + 1],
];

export const O_TETROMINO = [
  [0, 1, GRID_WIDTH, GRID_WIDTH + 1],
  [0, 1, GRID_WIDTH, GRID_WIDTH + 1],
  [0, 1, GRID_WIDTH, GRID_WIDTH + 1],
  [0, 1, GRID_WIDTH, GRID_WIDTH + 1],
];

export const I_TETROMINO = [
  [1, GRID_WIDTH + 1, GRID_WIDTH * 2 + 1, GRID_WIDTH * 3 + 1],
  [GRID_WIDTH, GRID_WIDTH + 1, GRID_WIDTH + 2, GRID_WIDTH + 3],
  [1, GRID_WIDTH + 1, GRID_WIDTH * 2 + 1, GRID_WIDTH * 3 + 1],
  [GRID_WIDTH, GRID_WIDTH + 1, GRID_WIDTH + 2, GRID_WIDTH + 3],
];

export const TETROMINOES = [
  L_TETROMINO,
  Z_TETROMINO,
  T_TETROMINO,
  O_TETROMINO,
  I_TETROMINO,
];

export const UP_NEXT_TETROMINOES = [
  [1, MINI_GRID_WIDTH + 1, MINI_GRID_WIDTH * 2 + 1, 2],
  [0, MINI_GRID_WIDTH, MINI_GRID_WIDTH + 1, MINI_GRID_WIDTH * 2 + 1],
  [1, MINI_GRID_WIDTH, MINI_GRID_WIDTH + 1, MINI_GRID_WIDTH + 2],
  [0, 1, MINI_GRID_WIDTH, MINI_GRID_WIDTH + 1],
  [1, MINI_GRID_WIDTH + 1, MINI_GRID_WIDTH * 2 + 1, MINI_GRID_WIDTH * 3 + 1],
];

export const createInitialGrid = () =>
  Array.from({ length: GRID_SIZE }, (_, index) => ({
    taken: index >= GRID_SIZE - GRID_WIDTH,
    color: null as string | null,
  }));
