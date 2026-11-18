"use client";

import UnderlineButton from "@/components/shared/underline-button";

export default function ScrollDownPill() {
  const scrollToWork = () => {
    document
      .querySelector('[data-section="work"]')
      ?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-8 z-30 flex justify-center">
      <div className="pointer-events-auto rounded-full bg-[#141414b3] px-4 py-2 text-white backdrop-blur">
        <UnderlineButton label="Scroll Down" onClick={scrollToWork} />
      </div>
    </div>
  );
}
