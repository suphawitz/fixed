"use client";

import FlipCard from "@/components/home/flip-card";
import PillButton from "@/components/shared/pill-button";
import { STATS, STATS_HEADING, STATS_INTRO } from "@/lib/data/content";

export default function Stats() {
  return (
    <section
      data-section="stats"
      className="noise-bg relative bg-ink px-6 pb-32 pt-28 text-white tablet:px-8 desktop:px-10"
    >
      <div className="mx-auto max-w-[760px] text-center">
        <h2 className="text-[40px] font-semibold leading-tight tracking-tight tablet:text-[56px] desktop:text-[72px]">
          {STATS_HEADING}
        </h2>
        <p className="mx-auto mt-6 max-w-[560px] text-[15px] leading-relaxed text-white/70">
          {STATS_INTRO}
        </p>
        <div className="mt-8 flex justify-center">
          <PillButton label="Let’s talk" href="/contact" variant="light" dataCursor="email" />
        </div>
      </div>

      <div className="mt-20 flex flex-col gap-3 tablet:flex-row tablet:items-start">
        {STATS.map((s, i) => (
          <div
            key={s.front.label}
            data-stat-card
            className="tablet:flex-1"
            style={{ marginTop: i > 0 ? 24 * i : 0 }}
          >
            <FlipCard
              autoMs={3000}
              className="h-[300px]"
              front={
                <div className="flex h-full flex-col justify-between rounded-[12px] bg-[#1e1e1e] p-6">
                  <p className="text-sm font-medium text-white/60">
                    ({s.front.label})
                  </p>
                  <div>
                    <p className="text-[44px] font-semibold tracking-tight">
                      {s.front.value}
                    </p>
                    <p className="mt-2 text-[13px] text-white/60">
                      {s.front.tagline}
                    </p>
                  </div>
                </div>
              }
              back={
                <div className="flex h-full flex-col justify-between rounded-[12px] bg-[#1e1e1e] p-6">
                  <p className="text-sm font-medium text-white/60">
                    ({s.back.num})
                  </p>
                  <div>
                    <p className="text-[20px] font-semibold tracking-tight">
                      {s.back.metric}
                    </p>
                    <p className="mt-1 tracking-widest text-white/80">★★★★★</p>
                    {s.back.quote && (
                      <p className="mt-2 text-[13px] italic text-white/60">
                        “{s.back.quote}”
                      </p>
                    )}
                  </div>
                </div>
              }
            />
          </div>
        ))}
      </div>
    </section>
  );
}
