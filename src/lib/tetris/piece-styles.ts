export const PIECE_COLOR_KEYS = [
  "orange",
  "red",
  "purple",
  "green",
  "blue",
] as const;

export type PieceColorKey = (typeof PIECE_COLOR_KEYS)[number];

export const getPieceCellClass = (color: string | null, locked = false) => {
  if (!color) {
    return locked ? "bg-piece-locked" : "";
  }

  const map: Record<string, string> = {
    orange: "bg-piece-orange",
    red: "bg-piece-red",
    purple: "bg-piece-purple",
    green: "bg-piece-green",
    blue: "bg-piece-blue",
  };

  return map[color] ?? "bg-piece-blue";
};
