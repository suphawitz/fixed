"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionLabel from "@/components/shared/section-label";

const IMG_1 =
  "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=2000&q=80";
const IMG_2 =
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=2000&q=80";

/**
 * Source Vision: full-bleed dark section; two images fade/scale in on
 * scroll (vision-img-1/2, vision-img-opacity) with a statement
 * (vision-text) fading over them.
 */
export default function Vision() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const img1Opacity = useTransform(scrollYProgress, [0.05, 0.35], [0.001, 1]);
  const img1Scale = useTransform(scrollYProgress, [0.05, 0.4], [1.15, 1]);
  const img2Opacity = useTransform(scrollYProgress, [0.4, 0.7], [0.001, 1]);
  const img2Scale = useTransform(scrollYProgress, [0.4, 0.75], [1.15, 1]);
  const textOpacity = useTransform(
    scrollYProgress,
    [0.35, 0.5, 0.75, 0.9],
    [0.001, 1, 1, 0.2],
  );

  return (
    <section
      ref={ref}
      data-section="vision"
      className="relative bg-ink-dark text-white"
    >
      <div className="flex h-[60vh] items-start justify-center pt-14">
        <SectionLabel text="(Our Vision)" className="text-white/80" />
      </div>

      {/* image 1 */}
      <div id="vision-img-1" className="relative h-dvh overflow-hidden">
        <motion.img
          data-vision-img
          src={IMG_1}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: img1Opacity, scale: img1Scale }}
        />
      </div>

      {/* image 2 + statement */}
      <div id="vision-img-2" className="relative h-dvh overflow-hidden">
        <motion.img
          data-vision-img
          src={IMG_2}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: img2Opacity, scale: img2Scale }}
        />
        <div
          id="vision-img-opacity"
          className="absolute inset-0 bg-ink-dark/30"
        />
        <div
          id="vision-text"
          className="absolute inset-0 flex items-center justify-center px-6"
        >
          <motion.p
            className="max-w-[900px] text-center text-[28px] font-medium leading-snug tracking-tight tablet:text-[40px] desktop:text-[48px]"
            style={{ opacity: textOpacity }}
          >
            We believe great brands are built on clarity — every decision
            intentional, every detail accountable, every pixel earning its
            place.
          </motion.p>
        </div>
      </div>

      <div className="flex h-[50vh] items-end justify-center pb-10">
        <p className="text-sm text-white/60">(Scroll for more)</p>
      </div>
    </section>
  );
}
