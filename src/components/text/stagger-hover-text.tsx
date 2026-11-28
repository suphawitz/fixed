"use client";

import { useAnimation } from "framer-motion";
import { motion } from "framer-motion";
import { STAGGER_HOVER_SPRING } from "@/lib/motion";

type Props = {
  text: string;
  as?: "p" | "span" | "h1" | "h2" | "h3" | "h4";
  className?: string;
};

/**
 * Source "Stagger Hover Text" (Framerize): chars roll in from below on
 * hover — reversed direction on enter, forward on leave. Each char sits
 * in an overflow-clip span; stagger 0.02s, y 30, spring 500/60.
 */
export default function StaggerHoverText({
  text,
  as = "span",
  className = "",
}: Props) {
  const units = text.split("");
  const controls = useAnimation();

  const replay = (direction: "reverse" | "forward") => {
    // Keyframes instead of set("hidden")+start(visible): with set(), chars
    // jump to opacity 0 immediately and — if frames never advance (embedded
    // preview panes freeze rAF) — stay invisible forever. Keyframes only
    // apply from the first animation frame, so frozen contexts keep the
    // text visible while real browsers still play the roll-in.
    void controls.start((i: number) => ({
      opacity: [0, 1],
      y: [30, 0],
      x: [0, 0],
      transition: {
        ...STAGGER_HOVER_SPRING,
        delay: (direction === "reverse" ? units.length - 1 - i : i) * 0.02,
        times: [0, 1],
      },
    }));
  };

  const Tag = motion[as];

  return (
    <Tag
      data-stagger-hover-root
      className={`inline-block ${className}`}
      initial="visible"
      animate={controls}
      onMouseEnter={() => replay("reverse")}
      onMouseLeave={() => replay("forward")}
      style={{
        whiteSpace: "pre-wrap",
        backfaceVisibility: "hidden",
        transform: "translateZ(0)",
      }}
    >
      {units.map((unit, i) => (
        <span
          key={i}
          data-clip
          style={{
            display: "inline-flex",
            overflow: "clip",
            marginRight: unit === " " ? "0.2em" : 0,
          }}
        >
          <motion.span
            data-hover-unit
            custom={i}
            variants={{
              hidden: { opacity: 0, y: 30, x: 0 },
              visible: (idx: number) => ({
                opacity: 1,
                y: 0,
                x: 0,
                transition: {
                  ...STAGGER_HOVER_SPRING,
                  delay: idx * 0.02,
                },
              }),
            }}
            style={{
              display: "inline-block",
              willChange: "transform, opacity",
              transform: "translateZ(0)",
            }}
          >
            {unit === " " ? "\u00A0" : unit}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
