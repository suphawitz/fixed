"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { CURSOR_SPRING, SLIDESHOW_SPRING } from "@/lib/motion";
import { PROJECTS } from "@/lib/data/projects";

type CursorState = "circle" | "work" | "email" | "view-work" | "read-more";

const LABELS: Record<string, string> = {
  email: "Email",
  "view-work": "View work",
  "read-more": "Read more",
};

// 9 covers: 4 project covers + 5 extras, 70px squares (source cursor strip)
const U = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=140&h=140&q=80`;
const STRIP = [
  ...PROJECTS.map((p) => p.cover),
  U("photo-1517841905240-472988babdf9"),
  U("photo-1544005313-94ddf0286df2"),
  U("photo-1472099645785-5658abf4ff4e"),
  U("photo-1438761681033-6461ffad8d80"),
  U("photo-1494790108377-be9c29b29330"),
];

/**
 * Source "Cursor" component: full-viewport crosshair with
 * mix-blend-mode difference; hovering [data-cursor] targets swaps state —
 * "work" shows a 9-image autoplay strip, others show label pills.
 * Follows the pointer with spring bounce 0 / duration 0.4.
 */
export default function Cursor() {
  const [visible, setVisible] = useState(false);
  const [state, setState] = useState<CursorState>("circle");
  const [coarse, setCoarse] = useState(false);
  const [index, setIndex] = useState(0);
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const springX = useSpring(x, CURSOR_SPRING);
  const springY = useSpring(y, CURSOR_SPRING);
  const stateRef = useRef<CursorState>("circle");
  stateRef.current = state;

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    if (mq.matches) {
      setCoarse(true);
      return;
    }

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const targetOf = (e: Event): HTMLElement | null => {
      const t = e.target as HTMLElement | null;
      if (!t || typeof (t as Element).closest !== "function") return null;
      return t.closest("[data-cursor]") as HTMLElement | null;
    };
    const onOver = (e: Event) => {
      const el = targetOf(e);
      if (!el) return;
      const v = el.getAttribute("data-cursor") as CursorState | null;
      if (v && v !== stateRef.current) setState(v);
    };
    const onOut = (e: Event) => {
      const el = targetOf(e);
      if (el) setState("circle");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, true);
    window.addEventListener("pointerout", onOut, true);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver, true);
      window.removeEventListener("pointerout", onOut, true);
    };
  }, [x, y]);

  // strip autoplay: advance every 1.5s (source slideshow interval)
  useEffect(() => {
    if (state !== "work") return;
    const t = setInterval(() => setIndex((i) => (i + 1) % STRIP.length), 1500);
    return () => clearInterval(t);
  }, [state]);

  if (coarse || !visible) return null;

  const showStrip = state === "work";
  const label = LABELS[state];

  return (
    <motion.div
      data-cursor-root
      data-cursor-state={state}
      className="pointer-events-none fixed left-0 top-0 z-[100]"
      style={{ x: springX, y: springY }}
      aria-hidden
    >
      <AnimatePresence>
        {visible && (
          <motion.div
            key="cursor-inner"
            data-cursor-inner
            data-cursor-state={state}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={CURSOR_SPRING}
            style={{
              transform: "translate(-50%, -50%)",
              mixBlendMode: showStrip || label ? "normal" : "difference",
            }}
          >
            {showStrip ? (
              <div className="relative flex h-[70px] w-[70px] items-center justify-center overflow-hidden rounded-none">
                <motion.div
                  className="flex"
                  animate={{ x: -index * 70 }}
                  transition={SLIDESHOW_SPRING}
                >
                  {STRIP.map((src, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={i}
                      data-cursor-strip-img
                      src={src}
                      alt=""
                      width={70}
                      height={70}
                      className="h-[70px] w-[70px] shrink-0 object-cover"
                    />
                  ))}
                </motion.div>
              </div>
            ) : label ? (
              <div className="flex h-[30px] w-[100px] items-center justify-center rounded-full bg-ink text-[12px] font-medium text-white">
                {label}
              </div>
            ) : (
              // crosshair: full-viewport lines + 20px center box
              <div className="relative h-[20px] w-[20px]">
                <span className="absolute left-[-50vw] top-1/2 h-px w-[100vw] -translate-y-1/2 bg-white" />
                <span className="absolute left-1/2 top-[-50vh] h-[100vh] w-px -translate-x-1/2 bg-white" />
                <span className="absolute inset-0 rounded-full border border-white/60" />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
