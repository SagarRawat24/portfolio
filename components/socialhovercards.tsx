

"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";

type Position = { x: number; y: number };

type SocialsWithHoverCardProps = {
  image: string;
  /** Controlled by the parent — true while the cursor is inside the button. */
  visible: boolean;
  /** Live cursor position (in viewport coords) — updated by the parent's onMouseMove on the button. */
  position: Position | null;
};

export function SocialsWithHoverCard({
  image,
  visible,
  position,
}: SocialsWithHoverCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // spring gives the card a slight "trailing" follow instead of teleporting
  // instantly to the cursor — same smoothing rinkitadhana.com uses
  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });

  useEffect(() => {
    if (position) {
      x.set(position.x);
      y.set(position.y);
    }
  }, [position, x, y]);

  return (
    <AnimatePresence>
      {visible && position && (
        <motion.div
          style={{
            position: "fixed",
            left: springX,
            top: springY,
            translateX: "-10%",
            translateY: "15%",
            zIndex: 9999,
            pointerEvents: "none", // purely visual, never blocks the button's own hover/click
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.2 }}
        >
          <img
            src={image}
            alt="LinkedIn"
            className="w-85 h-50 object-cover rounded-lg"
            draggable={false}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}