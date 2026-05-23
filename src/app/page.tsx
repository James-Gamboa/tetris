import { TetrisGame } from "@/components/tetris/tetris-game";

export default function HomePage() {
  return (
    <main className="arcade-bg flex min-h-screen items-center justify-center p-4 sm:p-8">
      <TetrisGame />
    </main>
  );
}
