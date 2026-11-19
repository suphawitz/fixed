"use client";

import StaggerText from "@/components/text/stagger-text";
import SectionLabel from "@/components/shared/section-label";
import DotRow from "@/components/shared/dot-row";

const CHAT = [
  { from: "them", text: "Morning! The new landing direction is ready for a look." },
  { from: "me", text: "Perfect timing — reviewing now." },
  { from: "them", text: "Also pushed the motion pass; springs feel right." },
];

export default function WhoWeAre() {
  return (
    <section
      data-section="who-we-are"
      className="bg-bg px-6 pb-28 pt-28 tablet:px-8 desktop:px-10"
    >
      <div className="grid gap-10 tablet:grid-cols-[220px_1fr]">
        <SectionLabel text="(Who we are)" className="text-gray-3" />
        <div>
          <p className="mb-4 text-[15px] font-medium">
            Fixed<sup className="text-[9px]">™</sup>
          </p>
          <StaggerText
            as="h2"
            text="We shape brands with focus, intention, and impact."
            split="word"
            stagger={0.04}
            trigger="inView"
            className="max-w-[900px] text-[42px] font-semibold leading-[1.08] tracking-[-2px] tablet:text-[56px] desktop:text-[72px]"
          />
        </div>
      </div>

      <DotRow count={3} className="my-16" />

      <div className="grid gap-3 tablet:grid-cols-2">
        {/* dark team card */}
        <div className="noise-bg relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[12px] bg-ink p-8 text-white">
          <p className="text-sm font-medium text-white/70">(Team of experts)</p>
          <div>
            <p className="max-w-[420px] text-[26px] font-medium leading-snug tablet:text-[32px]">
              Strategists, designers and engineers working as one team.
            </p>
          </div>
        </div>

        {/* gray collaboration card with chat UI */}
        <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[12px] bg-[radial-gradient(circle_at_50%_20%,#e8e8e8_0%,#9a9a9a_70%,#7d7d7d_100%)] p-8 text-white">
          <p className="text-sm font-medium text-white/80">(Live collaboration)</p>
          <div className="mx-auto w-full max-w-[440px] rounded-[12px] bg-white/25 p-4 backdrop-blur-md">
            <p className="mb-3 text-center text-xs text-white/80">Today 17:01</p>
            <div className="flex flex-col gap-2">
              {CHAT.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[80%] rounded-[10px] px-3 py-2 text-[13px] ${
                    m.from === "me"
                      ? "self-end bg-ink text-white"
                      : "self-start bg-white text-ink"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
