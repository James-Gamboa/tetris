import { cn } from "@/lib/utils";
import type { GridCell } from "@/lib/tetris/types";

import { TetrisCell } from "./tetris-cell";

type TetrisBoardProps = {
  cells: GridCell[];
  className?: string;
  boardRef?: React.RefObject<HTMLDivElement | null>;
};

export const TetrisBoard = ({
  cells,
  className,
  boardRef,
}: TetrisBoardProps) => {
  return (
    <div
      ref={boardRef}
      className={cn(
        "relative grid-well arcade-scanlines flex h-[400px] w-[200px] flex-wrap overflow-hidden rounded-md",
        className,
      )}
      data-slot="tetris-grid"
      role="img"
      aria-label="Tetris playfield"
    >
      {cells.map((cell, index) => (
        <TetrisCell
          key={index}
          color={cell.color}
          locked={cell.taken}
        />
      ))}
    </div>
  );
};
