import { BirthdayButton } from "@/components/BirthdayButton";
import { motion } from "motion/react";

interface Screen3Props {
  onNext: (msg: string) => void;
}

const LETTER_PARAGRAPHS = [
  {
    id: "p1",
    text: "I don't even know where to start, because how do you put into words what someone means to you? You're not just my little sister… you're a piece of my heart walking around outside me.",
  },
  {
    id: "p2",
    text: "Watching you grow has been one of the most beautiful things in my life. From the smallest, silliest moments to the times you didn't even realize it — you've made my life so much brighter just by being in it.",
  },
  {
    id: "p3",
    text: "You have this quiet strength in you, and this kindness that not everyone has. The way you care, the way you smile, the way you just exist — it means more than you know.",
  },
  {
    id: "p4",
    text: "I know life isn't always easy, and there will be days that feel heavy… but I hope you always remember that you are stronger than you think, and you will always have me, no matter what.",
  },
  {
    id: "p5",
    text: "You deserve all the happiness in the world, the kind that stays, the kind that feels warm and safe.",
  },
];

export function Screen3({ onNext }: Screen3Props) {
  return (
    <motion.div
      className="flex flex-col items-center px-6 py-10 w-full overflow-y-auto"
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -32 }}
      transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
    >
      <motion.div
        className="text-5xl mb-4"
        aria-hidden="true"
        animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
        transition={{
          duration: 3,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        🌸
      </motion.div>

      <motion.h2
        className="font-display text-2xl sm:text-3xl font-bold text-primary text-center mb-6"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.45 }}
      >
        Happy 17th birthday 💖
      </motion.h2>

      <motion.div
        className="w-full max-w-md bg-secondary/50 border border-primary/20 rounded-2xl p-6 sm:p-8 text-left shadow-md mb-8"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.25, duration: 0.5 }}
      >
        <div className="font-body text-foreground text-sm sm:text-base leading-relaxed space-y-4">
          {LETTER_PARAGRAPHS.map((para, i) => (
            <motion.p
              key={para.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
            >
              {para.text}
            </motion.p>
          ))}
          <motion.p
            className="font-semibold text-primary"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              delay: 0.3 + LETTER_PARAGRAPHS.length * 0.1,
              duration: 0.4,
            }}
          >
            I'm so proud of you. Always. Happy 17th birthday once again… I love
            you more than words can ever explain ❤️
          </motion.p>
        </div>
      </motion.div>

      <motion.div
        className="flex flex-col sm:flex-row gap-4 items-center pb-4"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.4 }}
      >
        <BirthdayButton
          label="This is so cute 🥺"
          variant="primary"
          onClick={() =>
            onNext("Aww, I knew you'd feel it 🥺💕 Coming right up…")
          }
          data-ocid="screen3-cute"
        />
        <BirthdayButton
          label="Can be better 💞"
          variant="secondary"
          onClick={() =>
            onNext("Oh you think so? Fine, I'll prove you wrong 💞 Keep going…")
          }
          data-ocid="screen3-better"
        />
      </motion.div>
    </motion.div>
  );
}
