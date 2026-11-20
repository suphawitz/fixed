"use client";

import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { FLIP_TWEEN } from "@/lib/motion";

/**
 * Source "Card Flip" (Framerize): rotateY flip with perspective 1000,
 * tween 1s ease [.15,.45,.15,1.35], auto-flip interval + progress dots.
 */
export default function FlipCard({
  front,
  back,
  autoMs = 3000,
  dots = true,
  className = "",
}: {
  front: ReactNode;
  back: ReactNode;
  autoMs?: number;
  dots?: boolean;
  className?: string;
}) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (autoMs <= 0) return;
    const t = setInterval(() => setFlipped((f) => !f), autoMs);
    return () => clearInterval(t);
  }, [autoMs]);

  return (
    <div
      data-flip-root
      data-flipped={String(flipped)}
      className={`relative ${className}`}
      style={{ perspective: 1000 }}
    >
      <div className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
        <motion.div
          className="absolute inset-0"
          style={{ backfaceVisibility: "hidden" }}
          animate={{ rotateY: flipped ? -180 : 0 }}
          transition={FLIP_TWEEN}
        >
          {front}
        </motion.div>
        <motion.div
          className="absolute inset-0"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          animate={{ rotateY: flipped ? 0 : 180 }}
          transition={FLIP_TWEEN}
        >
          {back}
        </motion.div>
      </div>
      {dots && (
        <div className="absolute right-5 top-5 z-10 flex gap-1.5">
          {[0, 1].map((i) => (
            <span
              key={i}
              data-flip-dot
              className={`h-1.5 w-1.5 rounded-full ${
                (flipped ? 1 : 0) === i ? "bg-white" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
