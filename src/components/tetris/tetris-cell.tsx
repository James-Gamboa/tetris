import { cn } from "@/lib/utils";
import { getPieceCellClass } from "@/lib/tetris/piece-styles";

type TetrisCellProps = {
  color: string | null;
  locked?: boolean;
  className?: string;
};

export const TetrisCell = ({ color, locked = false, className }: TetrisCellProps) => {
  const pieceClass = getPieceCellClass(color, locked && !color);

  return (
    <div
      className={cn(
        "box-border h-5 w-5 border border-black/20",
        pieceClass,
        className,
      )}
      aria-hidden="true"
    />
  );
};
