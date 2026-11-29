"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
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
 * Source hero: one sticky dvh stage pinned across the full 400vh scroll —
 * the intro (dots + giant wordmark) hands over to the white card
 * (services / intro / wordmark lockup) while the collage fades in behind
 * and the card eases down to 0.88. Nothing is ever blank mid-scroll.
 */
export default function Hero() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  // intro hands over to the card
  const introOpacity = useTransform(scrollYProgress, [0, 0.16, 0.26], [1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0, 0.26], [0, -140]);
  const pillOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);

  // collage fades in behind the card
  const collageOpacity = useTransform(scrollYProgress, [0.2, 0.45], [0, 1]);

  // card slides up + shrinks
  const cardOpacity = useTransform(scrollYProgress, [0.16, 0.3], [0.001, 1]);
  const cardY = useTransform(scrollYProgress, [0.16, 0.34], [120, 0]);
  const cardScale = useTransform(scrollYProgress, [0.35, 0.95], [1, 0.88]);
  const cardRadius = useTransform(scrollYProgress, [0.35, 0.95], [0, 10]);

  return (
    <section id="hero" data-section="hero" className="relative">
      <div
        id="hero-spacer"
        ref={runwayRef}
        data-framer-name="Spacer"
        className="relative h-[400vh]"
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

          {/* white card with services + lockup — scroll owns opacity/y/scale;
              no appear animation on the same property (it would win and
              kill the scroll choreography) */}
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
          </motion.div>

          {/* intro: dots + giant wordmark, hands over to the card —
              scroll fade on the outer layer, appear animation on inner
              layers (never the same property) */}
          <motion.div
            className="absolute inset-0 flex flex-col justify-end px-6 pb-10 tablet:px-8 desktop:px-10"
            style={{ opacity: introOpacity, y: introY }}
          >
            <div className="flex flex-col justify-end h-full relative">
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
                transition={{
                  ...APPEAR_SPRING_2,
                  delay: HERO_APPEAR_DELAYS.secondary,
                }}
              >
                Fixed<sup className="text-[0.3em]">™</sup>
              </motion.h1>
            </div>
          </motion.div>

          <HeroScrollPill opacity={pillOpacity} />
        </div>
      </div>
    </section>
  );
}

function HeroScrollPill({ opacity }: { opacity: MotionValue<number> }) {
  const lenis = useLenis();
  const scrollToWork = () => {
    const target = document.querySelector('[data-section="work"]');
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target as HTMLElement, { duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <motion.div
      data-scroll-down
      className="pointer-events-none absolute inset-x-0 bottom-8 z-30 flex justify-center"
      style={{ opacity }}
    >
      <div className="pointer-events-auto rounded-full bg-[#141414b3] px-4 py-2 text-white backdrop-blur">
        <UnderlineButton label="Scroll Down" onClick={scrollToWork} />
      </div>
    </motion.div>
  );
}
