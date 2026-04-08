import { BirthdayButton } from "@/components/BirthdayButton";
import { motion } from "motion/react";

interface Screen1Props {
  onNext: () => void;
  onFake: (msg: string) => void;
}

function FloatingHeart() {
  return (
    <motion.div
      className="text-6xl mb-6"
      aria-hidden="true"
      animate={{ y: [0, -10, 0], rotate: [-3, 3, -3] }}
      transition={{
        duration: 2.8,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    >
      💖
    </motion.div>
  );
}

export function Screen1({ onNext, onFake }: Screen1Props) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center px-6 py-12 w-full flex-1"
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -32 }}
      transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
    >
      <FloatingHeart />

      <motion.h1
        className="font-display text-4xl sm:text-5xl font-bold text-foreground leading-tight text-center mb-10 max-w-xs"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
      >
        Birthday girl… 💖
        <br />
        <span className="text-primary">I made something</span>
        <br />
        for you
      </motion.h1>

      <motion.div
        className="flex flex-col sm:flex-row gap-4 items-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <BirthdayButton
          label="Open it 👀"
          variant="primary"
          onClick={onNext}
          data-ocid="screen1-open"
        />
        <BirthdayButton
          label="Ignore 😒"
          variant="secondary"
          onClick={() =>
            onFake(
              "As if I'd let you ignore this 😒💖 You're already here, bestie.",
            )
          }
          data-ocid="screen1-ignore"
        />
      </motion.div>
    </motion.div>
  );
}
