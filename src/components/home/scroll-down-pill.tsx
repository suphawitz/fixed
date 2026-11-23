"use client";

import UnderlineButton from "@/components/shared/underline-button";
import { useLenis } from "@/components/shared/smooth-scroll";

/**
 * Source pill: absolutely positioned at the bottom of the hero intro
 * viewport (scrolls away with the hero). Uses Lenis for the anchor jump.
 */
export default function ScrollDownPill() {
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
    <div
      data-scroll-down
      className="pointer-events-none absolute inset-x-0 bottom-8 z-30 flex justify-center"
    >
      <div className="pointer-events-auto rounded-full bg-[#141414b3] px-4 py-2 text-white backdrop-blur">
        <UnderlineButton label="Scroll Down" onClick={scrollToWork} />
      </div>
    </div>
  );
}
