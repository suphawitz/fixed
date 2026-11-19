"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { SERVICES } from "@/lib/data/content";
import SectionLabel from "@/components/shared/section-label";
import DotRow from "@/components/shared/dot-row";
import PillButton from "@/components/shared/pill-button";

function ServiceRow({
  num,
  title,
  progress,
  index,
  total,
}: {
  num: string;
  title: string;
  progress: MotionValue<number>;
  index: number;
  total: number;
}) {
  // gray → ink as the row crosses the viewport (source service-00n triggers)
  const start = index / total;
  const end = (index + 1) / total;
  const color = useTransform(
    progress,
    [start, end],
    ["#d3d3d3", "#141414"],
  );

  return (
    <motion.a
      href="/contact"
      data-service-row
      id={`service-${num}`}
      className="group block border-b border-ink/8 py-2"
      style={{ color }}
    >
      <span className="mr-4 align-super text-[14px] font-medium text-gray-4 group-hover:text-[rgb(0,153,255)]">
        ({num})
      </span>
      <span
        data-service-title
        className="text-[44px] font-semibold leading-[1.05] tracking-[-2px] transition-colors duration-300 group-hover:text-[rgb(0,153,255)] tablet:text-[72px] desktop:text-[96px]"
      >
        {title}
      </span>
    </motion.a>
  );
}

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  return (
    <section
      data-section="services"
      className="bg-white px-6 pb-28 pt-24 tablet:px-8 desktop:px-10"
    >
      <div className="mb-16 flex items-center justify-between">
        <SectionLabel text="(Services)" className="text-gray-3" />
        <div className="flex items-center gap-12">
          <DotRow count={2} className="hidden w-40 tablet:flex" />
          <PillButton label="Get Started" href="/contact" variant="dark" />
        </div>
      </div>

      <div ref={ref} data-service-highlight className="flex flex-col">
        {SERVICES.map((s, i) => (
          <ServiceRow
            key={s.num}
            num={s.num}
            title={s.title}
            progress={scrollYProgress}
            index={i}
            total={SERVICES.length}
          />
        ))}
        <div id="service-end" className="h-16" />
      </div>
    </section>
  );
}
