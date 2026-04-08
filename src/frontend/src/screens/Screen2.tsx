import { BirthdayButton } from "@/components/BirthdayButton";
import { motion } from "motion/react";

interface Screen2Props {
  onNext: () => void;
  onFake: (msg: string) => void;
}

export function Screen2({ onNext, onFake }: Screen2Props) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center px-6 py-12 w-full flex-1"
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -32 }}
      transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
    >
      <motion.div
        className="text-6xl mb-6"
        aria-hidden="true"
        animate={{ rotate: [0, 8, -8, 0] }}
        transition={{
          duration: 2.4,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        🎀
      </motion.div>

      <motion.h2
        className="font-display text-3xl sm:text-4xl font-bold text-foreground text-center leading-tight mb-4 max-w-xs"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
      >
        Are you ready for
        <br />
        <span className="text-primary">your surprise?</span>
      </motion.h2>

      <motion.p
        className="font-body text-muted-foreground text-center text-base mb-10 max-w-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.28, duration: 0.4 }}
      >
        Something special is waiting for you… 🌸
      </motion.p>

      <motion.div
        className="flex flex-col sm:flex-row gap-4 items-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.38, duration: 0.4 }}
      >
        <BirthdayButton
          label="Yes obviously 💅"
          variant="primary"
          onClick={onNext}
          data-ocid="screen2-yes"
        />
        <BirthdayButton
          label="Not yet 🙈"
          variant="secondary"
          onClick={() =>
            onFake("Too late, you're already here 😌 No turning back now ✨")
          }
          data-ocid="screen2-notyet"
        />
      </motion.div>
    </motion.div>
  );
}
