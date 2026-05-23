export type GridCell = {
  taken: boolean;
  color: string | null;
};

export type TetrisGameState = {
  grid: GridCell[];
  score: number;
  scoreLabel: string;
  isRunning: boolean;
  isGameOver: boolean;
  currentPosition: number;
  currentRotation: number;
  currentPieceIndex: number;
  nextPieceIndex: number;
};
