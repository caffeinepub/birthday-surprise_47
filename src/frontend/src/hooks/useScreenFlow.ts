import type { ScreenId } from "@/types/birthday";
import { useCallback, useState } from "react";

export function useScreenFlow() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>(1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToScreen = useCallback((screen: ScreenId) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentScreen(screen);
      setIsTransitioning(false);
    }, 400);
  }, []);

  const nextScreen = useCallback(() => {
    setCurrentScreen((prev) => {
      const next = Math.min(prev + 1, 5) as ScreenId;
      if (next !== prev) {
        setIsTransitioning(true);
        setTimeout(() => setIsTransitioning(false), 400);
      }
      return next;
    });
  }, []);

  const restart = useCallback(() => {
    goToScreen(1);
  }, [goToScreen]);

  return { currentScreen, isTransitioning, nextScreen, restart, goToScreen };
}
