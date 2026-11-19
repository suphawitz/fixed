"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useEffect } from "react";

/**
 * Source Showreel: "Showreel 26©" title fades on scroll (showreel-text),
 * video wrapper scales from inset card to full-bleed (video-scale),
 * video plays when in view (video-play).
 */
export default function Showreel() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0.15, 0.55], [0.62, 1]);
  const radius = useTransform(scrollYProgress, [0.15, 0.55], [16, 0]);
  const textOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.3, 0.5],
    [1, 1, 0.001],
  );

  const inView = useInView(videoRef, { amount: 0.4 });
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (inView) void v.play().catch(() => {});
    else v.pause();
  }, [inView]);

  return (
    <section
      ref={ref}
      data-section="showreel"
      className="bg-ink px-3 pb-6 pt-6 desktop:px-0"
    >
      <div className="relative flex h-[40vh] items-center justify-center">
        <motion.p
          id="showreel-text"
          className="text-[44px] font-medium tracking-tight text-white tablet:text-[64px] desktop:text-[80px]"
          style={{ opacity: textOpacity }}
        >
          Showreel 26©
        </motion.p>
      </div>

      <motion.div
        id="video-scale"
        className="relative mx-auto w-full overflow-hidden bg-black desktop:w-full"
        style={{
          scale,
          borderRadius: radius,
          height: "100dvh",
        }}
      >
        <div id="video-play" className="absolute inset-0">
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          >
            <source src="/videos/showreel.mp4" type="video/mp4" />
          </video>
        </div>
      </motion.div>
    </section>
  );
}
