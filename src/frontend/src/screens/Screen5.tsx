import { BirthdayButton } from "@/components/BirthdayButton";
import { motion } from "motion/react";

interface Screen5Props {
  onReplay: () => void;
  onHug: () => void;
}

export function Screen5({ onReplay, onHug }: Screen5Props) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center px-6 py-12 w-full flex-1"
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -32 }}
      transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Pulsing heart */}
      <motion.div
        className="flex flex-col items-center gap-2 mb-6"
        initial={{ scale: 0, rotate: -15 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", damping: 10, stiffness: 180, delay: 0.1 }}
      >
        <motion.span
          className="text-8xl"
          animate={{ scale: [1, 1.12, 1] }}
          transition={{
            duration: 1.6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          aria-hidden="true"
        >
          ❤️
        </motion.span>
      </motion.div>

      {/* Title */}
      <motion.h2
        className="font-display text-4xl sm:text-5xl font-bold text-foreground text-center mb-4 leading-tight"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        Happy 17th Birthday <span className="text-primary">❤️</span>
      </motion.h2>

      {/* Emotional line */}
      <motion.p
        className="font-body text-muted-foreground text-center text-lg mb-3 max-w-xs leading-relaxed"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.48, duration: 0.5 }}
      >
        I'll always be there for you 🌸
      </motion.p>

      {/* Secondary warm note */}
      <motion.p
        className="font-body text-primary/70 text-center text-sm mb-10 max-w-xs italic"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65, duration: 0.5 }}
      >
        No matter what, no matter when — always 💕
      </motion.p>

      {/* Decorative sparkles */}
      <motion.div
        className="flex gap-3 text-2xl mb-8"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7, duration: 0.4 }}
      >
        {["🌸", "💖", "✨", "💕", "🎀"].map((emoji, i) => (
          <motion.span
            key={emoji}
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 1.8,
              delay: i * 0.18,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </motion.div>

      <motion.div
        className="flex flex-col sm:flex-row gap-4 items-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.4 }}
      >
        <BirthdayButton
          label="Replay 🔁"
          variant="secondary"
          onClick={onReplay}
          data-ocid="screen5-replay"
        />
        <BirthdayButton
          label="One more hug 🤗"
          variant="primary"
          onClick={onHug}
          data-ocid="screen5-hug"
        />
      </motion.div>
    </motion.div>
  );
}
