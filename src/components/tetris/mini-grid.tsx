import { cn } from "@/lib/utils";

import { TetrisCell } from "./tetris-cell";

type MiniGridProps = {
  cells: Array<{ color: string | null }>;
  className?: string;
  previewRef?: React.RefObject<HTMLDivElement | null>;
};

export const MiniGrid = ({ cells, className, previewRef }: MiniGridProps) => {
  return (
    <div
      ref={previewRef}
      className={cn(
        "grid-well flex h-20 w-20 flex-wrap overflow-hidden rounded-md",
        className,
      )}
      data-slot="tetris-mini-grid"
      aria-label="Next piece preview"
    >
      {cells.map((cell, index) => (
        <TetrisCell key={index} color={cell.color} />
      ))}
    </div>
  );
};
