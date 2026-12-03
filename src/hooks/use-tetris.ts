"use client";

import { useCallback, useEffect, useReducer, useRef } from "react";

import {
  COLORS,
  createInitialGrid,
  GRID_WIDTH,
  TETROMINOES,
  UP_NEXT_TETROMINOES,
} from "@/lib/tetris/constants";
import type { GridCell } from "@/lib/tetris/types";

const FALL_INTERVAL_MS = 1000;

type GameState = {
  grid: GridCell[];
  currentPosition: number;
  currentRotation: number;
  currentPieceIndex: number;
  nextPieceIndex: number;
  score: number;
  isRunning: boolean;
  hasStarted: boolean;
  isGameOver: boolean;
};

const createInitialState = (): GameState => ({
  grid: createInitialGrid(),
  currentPosition: 4,
  currentRotation: 0,
  currentPieceIndex: Math.floor(randomFloat() * TETROMINOES.length),
  nextPieceIndex: 0,
  score: 0,
  isRunning: false,
  hasStarted: false,
  isGameOver: false,
});

const getShape = (pieceIndex: number, rotation: number) =>
  TETROMINOES[pieceIndex][rotation];

const isAtRight = (shape: number[], position: number) =>
  shape.some((index) => (position + index + 1) % GRID_WIDTH === 0);

const isAtLeft = (shape: number[], position: number) =>
  shape.some((index) => (position + index) % GRID_WIDTH === 0);

const gameReducer = (
  state: GameState,
  action: GameState | ((current: GameState) => GameState),
): GameState => (typeof action === "function" ? action(state) : action);

const checkRotatedPosition = (state: GameState): GameState => {
  const shape = getShape(state.currentPieceIndex, state.currentRotation);
  let nextState = state;

  if ((nextState.currentPosition + 1) % GRID_WIDTH < 4) {
    if (isAtRight(shape, nextState.currentPosition)) {
      nextState = {
        ...nextState,
        currentPosition: nextState.currentPosition + 1,
      };
      return checkRotatedPosition(nextState);
    }
  } else if (nextState.currentPosition % GRID_WIDTH > 5) {
    if (isAtLeft(shape, nextState.currentPosition)) {
      nextState = {
        ...nextState,
        currentPosition: nextState.currentPosition - 1,
      };
      return checkRotatedPosition(nextState);
    }
  }

  return nextState;
};

const addScore = (grid: GridCell[]) => {
  const nextGrid = [...grid];
  let scoreDelta = 0;

  for (let rowStart = 0; rowStart < 199; rowStart += GRID_WIDTH) {
    const row = Array.from({ length: GRID_WIDTH }, (_, offset) => rowStart + offset);

    if (row.every((index) => nextGrid[index].taken)) {
      scoreDelta += 10;

      row.forEach((index) => {
        nextGrid[index] = { taken: false, color: null };
      });

      const removedRow = nextGrid.splice(rowStart, GRID_WIDTH);
      nextGrid.splice(0, 0, ...removedRow);
    }
  }

  return { grid: nextGrid, scoreDelta };
};

const buildDisplayGrid = (state: GameState) => {
  const displayGrid = state.grid.map((cell) => ({ ...cell }));

  if (state.hasStarted && !state.isGameOver) {
    const shape = getShape(state.currentPieceIndex, state.currentRotation);

    shape.forEach((index) => {
      const cellIndex = state.currentPosition + index;
      displayGrid[cellIndex] = {
        taken: false,
        color: COLORS[state.currentPieceIndex],
      };
    });
  }

  return displayGrid;
};

const buildNextPreview = (state: GameState) => {
  const preview = Array.from({ length: 16 }, () => ({
    color: null as string | null,
  }));

  if (!state.hasStarted) {
    return preview;
  }

  UP_NEXT_TETROMINOES[state.nextPieceIndex].forEach((index) => {
    preview[index] = { color: COLORS[state.nextPieceIndex] };
  });

  return preview;
};

export const useTetris = () => {
  const [state, setState] = useReducer(gameReducer, undefined, createInitialState);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const freeze = useCallback((current: GameState): GameState => {
    const shape = getShape(current.currentPieceIndex, current.currentRotation);

    if (
      !shape.some(
        (index) => current.grid[current.currentPosition + index + GRID_WIDTH]?.taken,
      )
    ) {
      return current;
    }

    const grid = [...current.grid];

    shape.forEach((index) => {
      const cellIndex = current.currentPosition + index;
      grid[cellIndex] = {
        taken: true,
        color: COLORS[current.currentPieceIndex],
      };
    });

    const nextPieceIndex = current.nextPieceIndex;
    const { grid: clearedGrid, scoreDelta } = addScore(grid);

    const nextState: GameState = {
      ...current,
      grid: clearedGrid,
      score: current.score + scoreDelta,
      currentPieceIndex: nextPieceIndex,
      nextPieceIndex: Math.floor(randomFloat() * TETROMINOES.length),
      currentRotation: 0,
      currentPosition: 4,
    };

    const spawnShape = getShape(
      nextState.currentPieceIndex,
      nextState.currentRotation,
    );

    if (
      spawnShape.some((index) => nextState.grid[nextState.currentPosition + index]?.taken)
    ) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }

      return {
        ...nextState,
        isGameOver: true,
        isRunning: false,
      };
    }

    return nextState;
  }, []);

  const moveDown = useCallback(() => {
    setState((current) => {
      const moved = {
        ...current,
        currentPosition: current.currentPosition + GRID_WIDTH,
      };

      return freeze(moved);
    });
  }, [freeze]);

  const moveLeft = useCallback(() => {
    setState((current) => {
      const shape = getShape(current.currentPieceIndex, current.currentRotation);
      let position = current.currentPosition;
      const isAtLeftEdge = shape.some((index) => (position + index) % GRID_WIDTH === 0);

      if (!isAtLeftEdge) {
        position -= 1;
      }

      if (shape.some((index) => current.grid[position + index]?.taken)) {
        position += 1;
      }

      return { ...current, currentPosition: position };
    });
  }, []);

  const moveRight = useCallback(() => {
    setState((current) => {
      const shape = getShape(current.currentPieceIndex, current.currentRotation);
      let position = current.currentPosition;
      const isAtRightEdge = shape.some(
        (index) => (position + index) % GRID_WIDTH === GRID_WIDTH - 1,
      );

      if (!isAtRightEdge) {
        position += 1;
      }

      if (shape.some((index) => current.grid[position + index]?.taken)) {
        position -= 1;
      }

      return { ...current, currentPosition: position };
    });
  }, []);

  const rotate = useCallback(() => {
    setState((current) => {
      let nextRotation = current.currentRotation + 1;

      if (nextRotation === TETROMINOES[0].length) {
        nextRotation = 0;
      }

      return checkRotatedPosition({
        ...current,
        currentRotation: nextRotation,
      });
    });
  }, []);

  const handleControl = useCallback(
    (event: KeyboardEvent) => {
      if (!state.isRunning || !state.hasStarted || state.isGameOver) {
        return;
      }

      if (event.keyCode === 37) {
        moveLeft();
      } else if (event.keyCode === 38) {
        rotate();
      } else if (event.keyCode === 39) {
        moveRight();
      } else if (event.keyCode === 40) {
        moveDown();
      }
    },
    [moveDown, moveLeft, moveRight, rotate, state.hasStarted, state.isGameOver, state.isRunning],
  );

  useEffect(() => {
    document.addEventListener("keyup", handleControl);

    return () => {
      document.removeEventListener("keyup", handleControl);
    };
  }, [handleControl]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const toggleGame = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
      setState((current) => ({ ...current, isRunning: false }));
      return;
    }

    setState((current) => ({
      ...current,
      hasStarted: true,
      isRunning: true,
      nextPieceIndex: Math.floor(randomFloat() * TETROMINOES.length),
    }));

    timerRef.current = setInterval(() => {
      moveDown();
    }, FALL_INTERVAL_MS);
  }, [moveDown]);

  return {
    displayGrid: buildDisplayGrid(state),
    nextPreview: buildNextPreview(state),
    score: state.isGameOver ? "end" : String(state.score),
    scorePoints: state.score,
    isRunning: state.isRunning,
    hasStarted: state.hasStarted,
    isGameOver: state.isGameOver,
    toggleGame,
  };
};

/** Uniform float in [0, 1) backed by the Web Crypto API. */
function randomFloat(): number {
  return crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
}
