import type { ConfettiPiece } from "@/types/birthday";
import { useCallback, useRef, useState } from "react";

const COLORS = [
  "oklch(0.78 0.18 355)",
  "oklch(0.82 0.14 20)",
  "oklch(0.85 0.12 45)",
  "oklch(0.80 0.16 330)",
  "oklch(0.75 0.20 300)",
  "oklch(0.88 0.10 80)",
  "oklch(0.76 0.18 200)",
  "oklch(0.84 0.12 140)",
];

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export function useConfetti() {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);
  const nextIdRef = useRef(0);

  const burst = useCallback((count = 60) => {
    const newPieces: ConfettiPiece[] = Array.from({ length: count }, () => {
      const id = nextIdRef.current++;
      const shapes: ConfettiPiece["shape"][] = ["rect", "circle", "star"];
      return {
        id,
        x: randomBetween(5, 95),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: randomBetween(6, 14),
        txDeg: randomBetween(0, 360),
        tyPx: randomBetween(80, 400),
        txPx: randomBetween(-200, 200),
        delay: randomBetween(0, 0.8),
        duration: randomBetween(1.8, 3.2),
        shape: shapes[Math.floor(Math.random() * shapes.length)],
      };
    });

    setPieces((prev) => [...prev, ...newPieces]);

    // Clean up after longest animation + delay
    setTimeout(() => {
      const idsToRemove = new Set(newPieces.map((p) => p.id));
      setPieces((prev) => prev.filter((p) => !idsToRemove.has(p.id)));
    }, 4500);
  }, []);

  return { pieces, burst };
}
