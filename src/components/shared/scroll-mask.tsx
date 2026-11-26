"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Source "ScrollHeightOverride": a wrapper whose height collapses
 * 100px → 0px as it scrolls into view (sections use ±100px negative
 * margins so content sits flush). offset ['start end', 'start 0.2'].
 */
export default function ScrollMask({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.2"],
  });
  const height = useTransform(scrollYProgress, [0, 1], [100, 0]);

  return (
    <div ref={ref} className="relative">
      <motion.div data-scroll-mask className="pointer-events-none" style={{ height, overflow: "hidden" }}>
        {children}
      </motion.div>
    </div>
  );
}
