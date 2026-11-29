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
import UnderlineButton from "@/components/shared/underline-button";
import { useLenis } from "@/components/shared/smooth-scroll";

const U = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

const COLLAGE = [
  U("photo-1529626455594-4ff0802cfb7e"),
  U("photo-1506794778202-cad84cf45f1d"),
  U("photo-1534773728080-33d31da27ae5"),
  U("photo-1519085360753-af0119f7cbe7"),
];

/**
 * Source hero structure: the intro (dots + giant wordmark + Scroll Down
 * pill) is a normal-flow dvh block that scrolls away naturally; AFTER it,
 * a 300vh runway pins the white card + collage in a sticky dvh stage where
 * the card eases down to 0.88 while the collage reveals. Intro and card
 * are never visible at the same time.
 */
export default function Hero() {
  return (
    <section id="hero" data-section="hero" className="relative">
      <HeroIntro />
      <HeroRunway />
    </section>
  );
}

function HeroIntro() {
  const lenis = useLenis();
  const scrollToWork = () => {
    const target = document.querySelector('[data-section="work"]');
    if (!target) return;
    if (lenis) lenis.scrollTo(target as HTMLElement, { duration: 1.2 });
    else target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      data-hero-intro
      className="relative flex h-dvh flex-col justify-end bg-bg px-6 pb-10 tablet:px-8 desktop:px-10"
    >
      <motion.div
        data-hero-dots
        className="absolute inset-x-6 top-[36%] tablet:inset-x-8 desktop:inset-x-10"
        initial={{ opacity: 0.001 }}
        animate={{ opacity: 1 }}
        transition={{ ...APPEAR_SPRING, delay: HERO_APPEAR_DELAYS.main }}
      >
        <DotRow count={4} className="w-full max-w-[1100px]" />
      </motion.div>
      <motion.h1
        className="text-[75px] font-semibold leading-[0.85] tracking-[-3.5px] tablet:text-[110px] desktop:text-[176px] desktop:leading-[149.6px] desktop:tracking-[-8px]"
        initial={{ opacity: 0.001, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...APPEAR_SPRING_2, delay: HERO_APPEAR_DELAYS.secondary }}
      >
        Fixed<sup className="text-[0.3em]">™</sup>
      </motion.h1>
      <div
        data-scroll-down
        className="pointer-events-none absolute inset-x-0 bottom-8 z-30 flex justify-center"
      >
        <div className="pointer-events-auto rounded-full bg-[#141414b3] px-4 py-2 text-white backdrop-blur">
          <UnderlineButton label="Scroll Down" onClick={scrollToWork} />
        </div>
      </div>
    </div>
  );
}

function HeroRunway() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  // card snaps in as the runway starts, then eases down over the runway
  const cardOpacity = useTransform(scrollYProgress, [0, 0.1], [0.001, 1]);
  const cardY = useTransform(scrollYProgress, [0, 0.12], [80, 0]);
  const cardScale = useTransform(scrollYProgress, [0.1, 0.95], [1, 0.88]);
  const cardRadius = useTransform(scrollYProgress, [0.1, 0.95], [0, 10]);
  const collageOpacity = useTransform(scrollYProgress, [0.05, 0.35], [0, 1]);

  return (
    <div
      id="hero-spacer"
      ref={runwayRef}
      data-framer-name="Spacer"
      className="relative h-[300vh]"
    >
      <div id="hero-scroll" className="absolute inset-0" data-framer-name="Hero Scroll" />

      <div
        data-hero-stage
        className="sticky top-0 h-dvh overflow-hidden bg-bg"
      >
        {/* collage behind the card */}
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

        {/* white card — scroll owns opacity/y/scale (no appear on the same
            property; animate would win and kill the choreography) */}
        <motion.div
          className="absolute inset-3 flex flex-col justify-between overflow-hidden bg-white px-6 py-10 tablet:inset-x-6 tablet:px-10 desktop:inset-x-8 desktop:px-14"
          style={{
            opacity: cardOpacity,
            y: cardY,
            scale: cardScale,
            borderRadius: cardRadius,
            originY: 0,
          }}
        >
          <CardBody />
        </motion.div>
      </div>
    </div>
  );
}

function CardBody() {
  return (
    <>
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
            <PillButton
              label="Let’s talk"
              href="/contact"
              variant="dark"
              dataCursor="email"
            />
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
    </>
  );
}
