"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  APPEAR_SPRING,
  APPEAR_SPRING_2,
  HERO_APPEAR_DELAYS,
} from "@/lib/motion";
import { HERO_SERVICES, HERO_INTRO } from "@/lib/data/content";
import StaggerText from "@/components/text/stagger-text";
import PillButton from "@/components/shared/pill-button";
import DotRow from "@/components/shared/dot-row";
import ScrollDownPill from "@/components/home/scroll-down-pill";

const U = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

const COLLAGE = [
  U("photo-1529626455594-4ff0802cfb7e"),
  U("photo-1506794778202-cad84cf45f1d"),
  U("photo-1534773728080-33d31da27ae5"),
  U("photo-1519085360753-af0119f7cbe7"),
];

/**
 * Source hero: full-viewport white intro with the giant wordmark, then a
 * ~1800px runway (#hero-scroll) over which the white card shrinks to
 * reveal the 4-image collage behind it.
 */
export default function Hero() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: runway } = useScroll({
    target: runwayRef,
    offset: ["start start", "end start"],
  });
  // card shrinks over the runway revealing the collage behind (source hero-scroll)
  const cardScale = useTransform(runway, [0.1, 0.9], [1, 0.88]);
  const cardRadius = useTransform(runway, [0.1, 0.9], [0, 10]);
  const collageOpacity = useTransform(runway, [0.15, 0.55], [0, 1]);

  return (
    <section id="hero" data-section="hero" className="relative">
      {/* intro viewport */}
      <div className="flex h-dvh flex-col justify-end bg-bg px-6 pb-10 tablet:px-8 desktop:px-10">
        <motion.p
          className="mb-6 text-sm font-medium text-gray-3"
          initial={{ opacity: 0.001 }}
          animate={{ opacity: 1 }}
          transition={{ ...APPEAR_SPRING, delay: HERO_APPEAR_DELAYS.main }}
        >
          (Design Studio)
        </motion.p>
        <motion.h1
          className="text-[75px] font-semibold leading-[0.85] tracking-[-3.5px] tablet:text-[110px] desktop:text-[176px] desktop:leading-[149.6px] desktop:tracking-[-8px]"
          initial={{ opacity: 0.001, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...APPEAR_SPRING_2, delay: HERO_APPEAR_DELAYS.secondary }}
        >
          Fixed<sup className="text-[0.3em]">™</sup> Studio
        </motion.h1>
        <motion.div
          className="mt-8"
          initial={{ opacity: 0.001 }}
          animate={{ opacity: 1 }}
          transition={{ ...APPEAR_SPRING, delay: HERO_APPEAR_DELAYS.main }}
        >
          <DotRow count={4} className="w-full max-w-[1100px]" />
        </motion.div>
      </div>

      {/* scroll runway */}
      <div
        id="hero-spacer"
        ref={runwayRef}
        data-framer-name="Spacer"
        className="relative h-[1800px]"
      >
        <div id="hero-scroll" className="absolute inset-0" data-framer-name="Hero Scroll" />
      </div>

      {/* card + collage reveal */}
      <div className="relative -mt-[100px]">
        {/* collage behind */}
        <motion.div
          data-hero-collage
          className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-3 p-3"
          style={{ opacity: collageOpacity }}
          aria-hidden
        >
          {COLLAGE.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={src}
              alt=""
              className="h-full w-full rounded-[7px] object-cover"
            />
          ))}
        </motion.div>

        {/* white card */}
        <motion.div
          className="relative mx-auto flex min-h-[92vh] w-full origin-top flex-col justify-between bg-white px-6 py-10 tablet:px-10 desktop:mx-8 desktop:px-14"
          style={{ scale: cardScale, borderRadius: cardRadius }}
          initial={{ opacity: 0.001 }}
          animate={{ opacity: 1 }}
          transition={{ ...APPEAR_SPRING_2, delay: HERO_APPEAR_DELAYS.secondary }}
        >
          <div className="flex flex-col gap-10 tablet:flex-row tablet:justify-between">
            <ul className="flex flex-col gap-1 text-[15px] font-medium">
              {HERO_SERVICES.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="max-w-[420px]">
              <p className="text-[15px] font-medium leading-relaxed">
                {HERO_INTRO}
              </p>
              <div className="mt-6">
                <PillButton label="Let’s talk" href="/contact" variant="dark" dataCursor="email" />
              </div>
            </div>
          </div>

          <div className="mt-14">
            <DotRow count={4} className="mb-16 max-w-[900px]" />
            <StaggerText
              as="p"
              text="Fixed™ Studio"
              split="char"
              stagger={0.015}
              trigger="appear"
              className="text-[13vw] font-semibold leading-none tracking-[-4px] tablet:text-[96px] desktop:text-[150px]"
            />
            <p className="mt-6 text-right text-xs text-gray-4">
              © 2026 Fixed™ Studio
            </p>
          </div>
        </motion.div>
      </div>

      <ScrollDownPill />
    </section>
  );
}
