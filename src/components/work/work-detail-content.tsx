"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { PROJECTS, type Project } from "@/lib/data/projects";
import SectionLabel from "@/components/shared/section-label";
import CurveDivider from "@/components/shared/curve-divider";
import PillButton from "@/components/shared/pill-button";

function RevealChar({
  char,
  progress,
  start,
  end,
}: {
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.12, 1]);
  return (
    <motion.span
      data-char
      style={{ opacity, display: "inline-block", whiteSpace: "pre" }}
    >
      {char}
    </motion.span>
  );
}

export default function WorkDetailContent({ project }: { project: Project }) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({
    target: titleRef,
    offset: ["start 0.9", "start 0.35"],
  });

  const chars = project.title.split("");
  const related = PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <main>
      {/* hero title with per-char opacity reveal */}
      <section className="bg-white px-6 pb-16 pt-36 tablet:px-8 desktop:px-10">
        <SectionLabel text="(Introduction)" className="mb-4 text-gray-3" />
        <h1
          ref={titleRef}
          className="text-[56px] font-semibold leading-none tracking-[-3px] tablet:text-[96px] desktop:text-[150px]"
        >
          {chars.map((c, i) => (
            <RevealChar
              key={i}
              char={c === " " ? "\u00A0" : c}
              progress={scrollYProgress}
              start={(i / chars.length) * 0.7}
              end={(i / chars.length) * 0.7 + 0.3}
            />
          ))}
        </h1>
        <div className="mt-10 flex flex-wrap gap-x-14 gap-y-4 border-t border-ink/10 pt-6 text-[15px]">
          <p>
            <span className="text-gray-4">Client: </span>
            <span className="font-medium">{project.client}</span>
          </p>
          <p>
            <span className="text-gray-4">Year: </span>
            <span className="font-medium">{project.year}</span>
          </p>
          <p>
            <span className="text-gray-4">Scope: </span>
            <span className="font-medium">Design, Development</span>
          </p>
        </div>
      </section>

      <div className="relative">
        <div className="relative h-[80vh] overflow-hidden bg-ink">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-detail-cover
            src={project.cover}
            alt={project.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
        <CurveDivider tone="white" />
      </div>

      <section className="bg-white px-6 pb-24 pt-20 tablet:px-8 desktop:px-10">
        <div className="grid gap-10 tablet:grid-cols-[220px_1fr]">
          <SectionLabel text="(About the project)" className="text-gray-3" />
          <div className="max-w-[760px]">
            <p className="text-[24px] font-medium leading-snug tracking-tight tablet:text-[30px]">
              {project.description}
            </p>
          </div>
        </div>

        {/* gallery */}
        <div className="mt-16 grid gap-3 tablet:grid-cols-2">
          {project.images.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={src}
              alt={`${project.title} detail ${i + 1}`}
              width={1200}
              height={800}
              className="w-full rounded-[7px] object-cover"
            />
          ))}
        </div>
      </section>

      {/* related works */}
      <section className="bg-bg-gray px-6 pb-28 pt-20 tablet:px-8 desktop:px-10">
        <SectionLabel text="(Related Works)" className="mb-10 text-gray-3" />
        <div className="grid gap-10 tablet:grid-cols-3">
          {related.map((p) => (
            <Link key={p.slug} href={`/work/${p.slug}`} data-cursor="view-work" className="group block">
              <div className="overflow-hidden rounded-[7px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.cover}
                  alt={p.title}
                  width={800}
                  height={600}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <h3 className="text-[18px] font-semibold tracking-tight">{p.title}</h3>
                <span className="text-sm text-gray-4">{p.year}</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-16 flex justify-center">
          <PillButton label="View all work" href="/work" variant="dark" />
        </div>
      </section>
    </main>
  );
}
