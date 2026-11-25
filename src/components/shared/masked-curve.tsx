"use client";

import ScrollMask from "@/components/shared/scroll-mask";

export type CurveTone = "white" | "black" | "gray";

const FILLS: Record<CurveTone, string> = {
  white: "#ffffff",
  black: "#141414",
  gray: "#f5f5f5",
};

/**
 * Source "Circle Wrapper" divider: a 100px overflow-hidden window with a
 * 150% × 750px ellipse (border-radius 50%) whose top (or bottom) arc
 * bridges two sections. The wrapper height collapses 100 → 0 on approach
 * (ScrollHeightOverride), so the arc "bites" as you scroll.
 */
export default function MaskedCurve({
  tone,
  flip = false,
}: {
  tone: CurveTone;
  flip?: boolean;
}) {
  return (
    <div className="pointer-events-none relative -my-[50px] h-0" aria-hidden>
      <div className="absolute inset-x-0 top-[-50px]">
        <ScrollMask>
          <div
            data-circle-bite
            data-curve-tone={tone}
            className="curve-mask relative h-[100px] overflow-hidden"
          >
            <div
              data-circle-ellipse
              className={`absolute left-[-25%] w-[150%] rounded-[50%] ${flip ? "bottom-0" : "top-0"}`}
              style={{ height: 750, backgroundColor: FILLS[tone] }}
            />
          </div>
        </ScrollMask>
      </div>
    </div>
  );
}
