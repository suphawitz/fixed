"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PROJECTS } from "@/lib/data/projects";
import { CLIENTS } from "@/lib/data/content";
import StaggerText from "@/components/text/stagger-text";
import SectionLabel from "@/components/shared/section-label";
import DotRow from "@/components/shared/dot-row";
import PillButton from "@/components/shared/pill-button";
import { HOVER_TWEEN } from "@/lib/motion";

export default function WorkSection() {
  return (
    <section data-section="work" className="bg-bg-gray px-6 pb-24 pt-24 tablet:px-8 desktop:px-10">
      {/* client logo strip */}
      <div className="mb-16 grid grid-cols-2 gap-3 tablet:grid-cols-4">
        {CLIENTS.map((client) => (
          <div
            key={client}
            data-client-logo
            className="flex h-[120px] items-center justify-center rounded-[7px] border border-ink/5 bg-white"
          >
            <span className="text-lg font-semibold tracking-tight text-ink/70 blur-[0.5px]">
              {client}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-16 tablet:flex-row">
        {/* heading column sticks while the rows scroll past (source sticky copy) */}
        <div
          data-work-heading-col
          className="flex min-w-0 flex-col justify-between tablet:sticky tablet:top-24 tablet:self-start"
        >
          <div>
            <SectionLabel text="(Portfolio 26©)" className="mb-4 text-gray-3" />
            <h2
              data-work-heading
              className="text-[64px] font-semibold leading-none tracking-[-3px] tablet:text-[88px] desktop:text-[120px]"
            >
              <StaggerText text="Work" split="char" stagger={0.03} trigger="inView" />
              <sup className="ml-3 align-super text-[14px] font-medium tracking-normal text-gray-4">(4)</sup>
            </h2>
          </div>
          <div className="mt-16 flex flex-col gap-10">
            <DotRow count={1} className="w-6" />
            <div>
              <PillButton label="View all work" href="/work" variant="dark" />
            </div>
          </div>
        </div>

        {/* work rows */}
        <div className="flex min-w-0 flex-1 flex-col gap-12">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ ...HOVER_TWEEN, delay: (i % 2) * 0.08 }}
            >
              <Link
                href={`/work/${p.slug}`}
                data-cursor="work"
                className="group block"
              >
                <div className="overflow-hidden rounded-[7px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.cover}
                    alt={p.title}
                    width={1200}
                    height={800}
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] tablet:max-w-[580px] tablet:ml-auto"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <h3 className="text-[22px] font-semibold tracking-tight">{p.title}</h3>
                  <p className="text-sm text-gray-4">
                    {p.client} {p.year}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
