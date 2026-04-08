import type { ModalState } from "@/types/birthday";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";

interface PlayfulModalProps extends ModalState {
  onClose: () => void;
}

export function PlayfulModal({ isOpen, message, onClose }: PlayfulModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      closeRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm"
            style={{ zIndex: 200 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(90vw,400px)]"
            style={{ zIndex: 201 }}
            initial={{ scale: 0.7, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: -10 }}
            transition={{ type: "spring", damping: 18, stiffness: 280 }}
          >
            <dialog
              open
              aria-modal="true"
              aria-label="Playful message"
              style={{
                background: "transparent",
                border: "none",
                padding: 0,
                margin: 0,
                width: "100%",
              }}
            >
              <div className="rounded-2xl bg-card shadow-lg border border-primary/20 p-8 flex flex-col items-center gap-5 text-center">
                <div className="text-4xl animate-bounce">💖</div>
                <p className="font-display text-foreground text-lg leading-relaxed font-semibold">
                  {message}
                </p>
                <button
                  type="button"
                  ref={closeRef}
                  onClick={onClose}
                  data-ocid="modal-close"
                  className="px-6 py-2.5 rounded-full bg-primary text-primary-foreground font-body font-medium text-sm transition-smooth hover:scale-105 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
                >
                  Okay fine 😌
                </button>
              </div>
            </dialog>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
