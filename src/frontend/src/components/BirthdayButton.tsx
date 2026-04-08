import { motion } from "motion/react";

interface BirthdayButtonProps {
  label: string;
  variant: "primary" | "secondary";
  onClick: () => void;
  "data-ocid"?: string;
}

export function BirthdayButton({
  label,
  variant,
  onClick,
  "data-ocid": ocid,
}: BirthdayButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      data-ocid={ocid}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", damping: 18, stiffness: 320 }}
      className={[
        "relative inline-flex items-center justify-center px-7 py-3 rounded-full font-body font-semibold text-base",
        "transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "min-h-[44px] min-w-[140px]",
        variant === "primary"
          ? "bg-primary text-primary-foreground shadow-md hover:shadow-lg"
          : "bg-transparent border-2 border-primary/60 text-foreground hover:border-primary hover:bg-primary/10",
      ].join(" ")}
    >
      {label}
    </motion.button>
  );
}
