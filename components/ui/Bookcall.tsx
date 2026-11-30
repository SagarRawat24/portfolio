"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone } from "lucide-react";

interface BookCallButtonProps {
  href?: string;
  label?: string;
}

export function BookCallButton({
  href = "https://cal.com/your-handle",
  label = "Book an intro call",
}: BookCallButtonProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="relative inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-neutral-900 px-5 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-neutral-800 hover:border-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/40"
    >
      <span className="relative flex h-[18px] w-[18px] items-center justify-center">
        {/* Pulse rings — only mounted while hovered */}
        <AnimatePresence>
          {hovered &&
            [0, 0.35].map((delay) => (
              <motion.span
                key={delay}
                className="absolute inset-[-6px] rounded-full border border-white/15"
                initial={{ opacity: 0.6, scale: 0.6 }}
                animate={{ opacity: 0, scale: 1.6 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 1.1,
                  repeat: Infinity,
                  delay,
                  ease: "easeOut",
                }}
              />
            ))}
        </AnimatePresence>

        {/* Wiggling phone icon */}
        <motion.span
          className="flex items-center justify-center"
          animate={
            hovered
              ? { rotate: [0, -18, 14, -10, 6, 0] }
              : { rotate: 0 }
          }
          transition={
            hovered
              ? { duration: 0.5, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.2 }
          }
        >
          <Phone size={18} strokeWidth={2} />
        </motion.span>
      </span>

      <span>{label}</span>
    </a>
  );
}