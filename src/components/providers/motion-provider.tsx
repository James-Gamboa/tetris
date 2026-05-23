"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

type MotionProviderProps = {
  children: React.ReactNode;
};

export const MotionProvider = ({ children }: MotionProviderProps) => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
  const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    let frameId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    };

    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
};
