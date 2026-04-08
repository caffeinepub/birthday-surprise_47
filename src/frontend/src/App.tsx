import { Volume2, VolumeX } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Confetti } from "@/components/Confetti";
import { PlayfulModal } from "@/components/PlayfulModal";
import { useAudio } from "@/hooks/useAudio";
import { useConfetti } from "@/hooks/useConfetti";
import { useScreenFlow } from "@/hooks/useScreenFlow";
import { Screen1 } from "@/screens/Screen1";
import { Screen2 } from "@/screens/Screen2";
import { Screen3 } from "@/screens/Screen3";
import { Screen4 } from "@/screens/Screen4";
import { Screen5 } from "@/screens/Screen5";

import type { ModalState } from "@/types/birthday";

// ── App root ──────────────────────────────────────────────────────────────────
export default function App() {
  const { currentScreen, nextScreen, restart } = useScreenFlow();
  const { pieces, burst } = useConfetti();
  const { start, toggle, isPlaying } = useAudio();

  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    message: "",
  });
  const [pendingNext, setPendingNext] = useState(false);
  const hasInteracted = useRef(false);

  const triggerInteraction = useCallback(() => {
    if (!hasInteracted.current) {
      hasInteracted.current = true;
      start();
      burst(55);
    }
  }, [start, burst]);

  const handleNext = useCallback(() => {
    triggerInteraction();
    burst(40);
    nextScreen();
  }, [triggerInteraction, burst, nextScreen]);

  const handleFake = useCallback(
    (msg: string) => {
      triggerInteraction();
      setModal({ isOpen: true, message: msg });
    },
    [triggerInteraction],
  );

  const handleScreen3Next = useCallback(
    (msg: string) => {
      triggerInteraction();
      setModal({ isOpen: true, message: msg });
      setPendingNext(true);
    },
    [triggerInteraction],
  );

  const handleModalClose = useCallback(() => {
    setModal({ isOpen: false, message: "" });
    if (pendingNext) {
      setPendingNext(false);
      burst(40);
      nextScreen();
    }
  }, [pendingNext, burst, nextScreen]);

  const handleReplay = useCallback(() => {
    burst(70);
    restart();
  }, [burst, restart]);

  const handleHug = useCallback(() => {
    burst(80);
    setModal({
      isOpen: true,
      message:
        "Consider yourself hugged — tight, warm, and full of love 🤗💕 You deserve all the good things in this world.",
    });
  }, [burst]);

  // Burst confetti on every screen change
  useEffect(() => {
    if (currentScreen > 1) burst(35);
  }, [currentScreen, burst]);

  return (
    <div
      className="relative min-h-screen bg-background flex flex-col overflow-hidden"
      data-ocid="app-root"
    >
      {/* Decorative background blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-25"
          style={{
            background:
              "radial-gradient(circle, oklch(0.85 0.18 355), transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, oklch(0.82 0.16 20), transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background:
              "radial-gradient(circle, oklch(0.78 0.20 355), transparent 70%)",
          }}
        />
      </div>

      {/* Music toggle */}
      <button
        type="button"
        onClick={toggle}
        data-ocid="music-toggle"
        aria-label={isPlaying ? "Mute music" : "Play music"}
        className="fixed top-4 right-4 z-50 w-10 h-10 rounded-full bg-card border border-border shadow-sm flex items-center justify-center transition-smooth hover:scale-110 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {isPlaying ? (
          <Volume2 size={16} className="text-primary" />
        ) : (
          <VolumeX size={16} className="text-muted-foreground" />
        )}
      </button>

      {/* Screen content */}
      <main
        className="flex-1 flex flex-col min-h-screen"
        data-ocid="main-content"
      >
        <AnimatePresence mode="wait">
          {currentScreen === 1 && (
            <Screen1 key="1" onNext={handleNext} onFake={handleFake} />
          )}
          {currentScreen === 2 && (
            <Screen2 key="2" onNext={handleNext} onFake={handleFake} />
          )}
          {currentScreen === 3 && (
            <Screen3 key="3" onNext={handleScreen3Next} />
          )}
          {currentScreen === 4 && <Screen4 key="4" onNext={handleNext} />}
          {currentScreen === 5 && (
            <Screen5 key="5" onReplay={handleReplay} onHug={handleHug} />
          )}
        </AnimatePresence>
      </main>

      {/* Confetti layer */}
      <Confetti pieces={pieces} />

      {/* Playful modal */}
      <PlayfulModal
        isOpen={modal.isOpen}
        message={modal.message}
        onClose={handleModalClose}
      />

      {/* Footer */}
      <footer className="relative z-10 py-3 text-center text-xs text-muted-foreground font-body">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
            typeof window !== "undefined" ? window.location.hostname : "",
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline transition-smooth"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
