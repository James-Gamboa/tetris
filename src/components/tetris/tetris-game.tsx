"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Pause,
  Play,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useTetris } from "@/hooks/use-tetris";

import { MiniGrid } from "./mini-grid";
import { TetrisBoard } from "./tetris-board";

const CONTROLS = [
  { key: "←", label: "Left", icon: ArrowLeft },
  { key: "→", label: "Right", icon: ArrowRight },
  { key: "↑", label: "Rotate", icon: ArrowUp },
  { key: "↓", label: "Drop", icon: ArrowDown },
] as const;

export const TetrisGame = () => {
  const {
    displayGrid,
    nextPreview,
    score,
    scorePoints,
    isRunning,
    isGameOver,
    toggleGame,
  } = useTetris();

  const scoreRef = useRef<HTMLSpanElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const previousScoreRef = useRef(score);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

    timeline.from(containerRef.current, {
      opacity: 0,
      y: 24,
      duration: 0.7,
    });

    timeline.from(
      boardRef.current,
      {
        scale: 0.92,
        duration: 0.5,
      },
      "-=0.4",
    );

    timeline.from(
      previewRef.current,
      {
        opacity: 0,
        x: 16,
        duration: 0.45,
      },
      "-=0.3",
    );
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || score === previousScoreRef.current) {
      previousScoreRef.current = score;
      return;
    }

    if (score !== "end" && Number(score) > Number(previousScoreRef.current)) {
      gsap.fromTo(
        scoreRef.current,
        { scale: 1.25, color: "#22d3ee" },
        { scale: 1, color: "#22d3ee", duration: 0.4, ease: "back.out(2.5)" },
      );
    }

    if (score === "end") {
      gsap.to(boardRef.current, {
        x: 6,
        duration: 0.07,
        repeat: 7,
        yoyo: true,
        ease: "power1.inOut",
      });
    }

    previousScoreRef.current = score;
  }, [score]);

  const handleToggleGame = () => {
    toggleGame();

    if (!isRunning) {
      gsap.to(boardRef.current, {
        boxShadow: "0 0 0 3px rgba(34, 211, 238, 0.5)",
        duration: 0.2,
        yoyo: true,
        repeat: 1,
      });
    }
  };

  return (
    <TooltipProvider delayDuration={200}>
      <div
        ref={containerRef}
        className="mx-auto w-full max-w-3xl"
      >
        <Card className="relative overflow-hidden border-primary/20 bg-card/95 backdrop-blur-sm">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
            aria-hidden="true"
          />

          <CardHeader className="border-b border-border/60 pb-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <CardTitle className="font-display text-base tracking-[0.2em] text-primary uppercase sm:text-lg">
                  Tetris
                </CardTitle>
                <CardDescription>
                  Stack blocks. Clear lines. Beat your score.
                </CardDescription>
              </div>

              <div className="flex flex-col items-end gap-1">
                <span className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  Score
                </span>
                <Badge variant="score" id="score">
                  <span ref={scoreRef} className="inline-block">
                    {score}
                  </span>
                </Badge>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-6">
            <div
              className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-center"
              data-slot="tetris-container"
            >
              <div
                className="relative shrink-0 rounded-lg p-3 ring-1 ring-primary/20"
                style={{
                  boxShadow: "0 0 40px rgba(34, 211, 238, 0.08)",
                }}
              >
                <TetrisBoard cells={displayGrid} boardRef={boardRef} />
              </div>

              <div
                className="flex w-full max-w-xs flex-col gap-5 lg:w-56"
              >
                <Card className="gap-3 border-border/80 bg-muted/40 py-4 shadow-none">
                  <CardHeader className="px-4 pb-0">
                    <CardTitle className="text-xs tracking-widest text-muted-foreground uppercase">
                      Next
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex justify-center px-4">
                    <MiniGrid cells={nextPreview} previewRef={previewRef} />
                  </CardContent>
                </Card>

                <Separator />

                <div className="space-y-2">
                  <p className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    Controls
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {CONTROLS.map(({ key, label, icon: Icon }) => (
                      <Tooltip key={key}>
                        <TooltipTrigger asChild>
                          <div
                            className="flex items-center gap-2 rounded-md border border-border/70 bg-secondary/50 px-3 py-2 text-sm text-secondary-foreground"
                            tabIndex={0}
                            aria-label={`${label}: ${key}`}
                          >
                            <Icon className="size-3.5 text-primary" aria-hidden="true" />
                            <span className="font-mono text-xs text-muted-foreground">
                              {key}
                            </span>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>{label}</TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                </div>

                <Button
                  id="start-button"
                  type="button"
                  size="lg"
                  onClick={handleToggleGame}
                  aria-pressed={isRunning}
                  aria-label={isRunning ? "Pause game" : "Start game"}
                  className="w-full"
                >
                  {isRunning ? (
                    <>
                      <Pause className="size-4" aria-hidden="true" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="size-4" aria-hidden="true" />
                      {isGameOver ? "Resume" : "Start"}
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Dialog open={isGameOver}>
          <DialogContent aria-describedby="game-over-description">
            <DialogHeader>
              <DialogTitle>Game Over</DialogTitle>
              <DialogDescription id="game-over-description">
                The stack reached the top. Your final score is{" "}
                <span className="font-mono font-semibold text-primary">
                  {scorePoints}
                </span>
                .
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                type="button"
                onClick={() => window.location.reload()}
                className="w-full sm:w-auto"
              >
                Play Again
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </TooltipProvider>
  );
};
