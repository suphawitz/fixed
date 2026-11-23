"use client";

import ScrollMask from "@/components/shared/scroll-mask";
import CurveDivider from "@/components/shared/curve-divider";

/**
 * Source pattern: the 100px "Circle Wrapper" between sections collapses
 * (height 100 → 0) as it scrolls into view — the curved divider bites
 * into the page. Static sections must NOT be wrapped by the mask.
 */
export default function MaskedCurve({
  tone,
  flip = false,
}: {
  tone: "white" | "black";
  flip?: boolean;
}) {
  return (
    <div className="relative -my-[50px] h-0" aria-hidden>
      <div className="absolute inset-x-0 top-[-50px]">
        <ScrollMask>
          <div className="relative h-[100px]">
            <CurveDivider tone={tone} flip={flip} static />
          </div>
        </ScrollMask>
      </div>
    </div>
  );
}
