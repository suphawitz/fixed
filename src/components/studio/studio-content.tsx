"use client";

import StaggerText from "@/components/text/stagger-text";
import SectionLabel from "@/components/shared/section-label";
import DotRow from "@/components/shared/dot-row";
import CurveDivider from "@/components/shared/curve-divider";

const PORTRAIT =
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=2000&q=80";

export default function StudioContent() {
  return (
    <main>
      <section className="bg-white px-6 pb-24 pt-36 tablet:px-8 desktop:px-10">
        <SectionLabel text="(Studio)" className="mb-4 text-gray-3" />
        <StaggerText
          as="h1"
          text="A small studio with a sharp focus."
          split="char"
          stagger={0.015}
          trigger="appear"
          className="max-w-[1100px] text-[56px] font-semibold leading-[1.02] tracking-[-3px] tablet:text-[84px] desktop:text-[120px]"
        />
        <DotRow count={3} className="mt-14 max-w-[720px]" />
      </section>

      <div className="relative">
        <div className="relative h-[85vh] overflow-hidden bg-ink">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-studio-portrait
            src={PORTRAIT}
            alt=""
            className="absolute inset-0 h-full w-full object-cover grayscale"
          />
        </div>
        <CurveDivider tone="white" />
      </div>

      <section className="bg-white px-6 pb-28 pt-24 tablet:px-8 desktop:px-10">
        <div className="grid gap-10 tablet:grid-cols-[220px_1fr]">
          <SectionLabel text="(Approach)" className="text-gray-3" />
          <div className="max-w-[760px]">
            <p className="text-[24px] font-medium leading-snug tracking-tight tablet:text-[30px]">
              We believe great brands are built on clarity — every decision
              intentional, every detail accountable, every pixel earning its
              place.
            </p>
            <p className="mt-8 max-w-[560px] text-[15px] leading-relaxed text-gray-3">
              From strategy to launch, one team owns the work end to end. No
              hand-offs, no lost context — just a tight loop between thinking,
              design and engineering.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
