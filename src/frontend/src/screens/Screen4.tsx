import { BirthdayButton } from "@/components/BirthdayButton";
import { motion } from "motion/react";

interface Screen4Props {
  onNext: () => void;
}

const AMAZING_TRAITS = [
  {
    letter: "N",
    word: "Naughty",
    emoji: "😈",
    color: "bg-secondary/70 border-primary/30",
  },
  {
    letter: "I",
    word: "Intelligent",
    emoji: "🧠",
    color: "bg-accent/20 border-accent/30",
  },
  {
    letter: "D",
    word: "Dashing",
    emoji: "✨",
    color: "bg-primary/15 border-primary/25",
  },
  {
    letter: "H",
    word: "Honest",
    emoji: "🌿",
    color: "bg-muted border-border",
  },
  {
    letter: "I",
    word: "Irreplaceable",
    emoji: "💎",
    color: "bg-secondary/50 border-primary/20",
  },
];

export function Screen4({ onNext }: Screen4Props) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center px-6 py-12 w-full flex-1"
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -32 }}
      transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
    >
      <motion.div
        className="text-5xl mb-4"
        aria-hidden="true"
        animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
        transition={{
          duration: 2.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        ✨
      </motion.div>

      <motion.h2
        className="font-display text-3xl sm:text-4xl font-bold text-foreground text-center mb-8 max-w-xs leading-tight"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.45 }}
      >
        Why you're <span className="text-primary">amazing</span> ✨
      </motion.h2>

      <div className="w-full max-w-sm flex flex-col gap-3 mb-8">
        {AMAZING_TRAITS.map((trait, i) => (
          <motion.div
            key={trait.word}
            className={`flex items-center gap-4 px-6 py-3.5 rounded-xl border ${trait.color}`}
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: i * 0.13 + 0.2,
              duration: 0.4,
              ease: [0.34, 1.56, 0.64, 1],
            }}
            whileHover={{ scale: 1.03, x: 4 }}
          >
            <span className="font-display font-bold text-primary text-2xl w-6 text-center select-none">
              {trait.letter}
            </span>
            <span className="font-body text-foreground font-medium text-base flex-1">
              {trait.word}
            </span>
            <motion.span
              className="text-xl"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{
                duration: 2,
                delay: i * 0.3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              {trait.emoji}
            </motion.span>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="flex flex-col sm:flex-row gap-4 items-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.4 }}
      >
        <BirthdayButton
          label="I know 😌"
          variant="primary"
          onClick={onNext}
          data-ocid="screen4-iknow"
        />
        <BirthdayButton
          label="Say more 👀"
          variant="secondary"
          onClick={onNext}
          data-ocid="screen4-saymore"
        />
      </motion.div>
    </motion.div>
  );
}
