"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  split?: "char" | "word";
  stagger?: number;
  x?: number;
  y?: number;
  trigger?: "appear" | "inView";
  delay?: number;
  once?: boolean;
  reverse?: boolean;
  className?: string;
};

/**
 * Source "Stagger Text v1": per-unit reveal with delay = index * stagger.
 * trigger "appear" plays on mount; "inView" plays when scrolled into view.
 */
export default function StaggerText({
  text,
  as = "p",
  split = "word",
  stagger = 0.03,
  x = 0,
  y = 0,
  trigger = "appear",
  delay = 0,
  once = true,
  reverse = false,
  className = "",
}: Props) {
  const units = useMemo(
    () => (split === "word" ? text.split(" ") : text.split("")),
    [text, split],
  );

  const hidden = { opacity: 0, x, y };
  const visible = (i: number) => ({
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      type: "spring" as const,
      bounce: 0.2,
      duration: 0.4,
      delay: delay + (reverse ? units.length - 1 - i : i) * stagger,
    },
  });

  const Tag = motion[as];

  return (
    <Tag
      className={`inline-block ${className}`}
      initial="hidden"
      {...(trigger === "inView"
        ? { whileInView: "visible", viewport: { once, amount: 0.3 } }
        : { animate: "visible" })}
      style={{ whiteSpace: "pre-wrap" }}
    >
      {units.map((unit, i) => (
        <span
          key={`${unit}-${i}`}
          style={{ display: "inline-flex", overflow: "clip" }}
        >
          <motion.span
            data-stagger-unit
            custom={i}
            variants={{
              hidden,
              visible: visible(i),
            }}
            style={{
              display: "inline-block",
              willChange: "transform, opacity",
              marginRight: split === "word" ? "0.25em" : undefined,
            }}
          >
            {unit === " " ? "\u00A0" : unit}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
