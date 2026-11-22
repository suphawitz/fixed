import type { Metadata } from "next";
import Link from "next/link";
import { PROJECTS } from "@/lib/data/projects";
import StaggerText from "@/components/text/stagger-text";
import SectionLabel from "@/components/shared/section-label";
import CurveDivider from "@/components/shared/curve-divider";

export const metadata: Metadata = {
  title: "Fixed™ — Work",
  description: "Selected work by Fixed™ Studio.",
};

export default function WorkIndexPage() {
  return (
    <main>
      <section className="bg-white px-6 pb-24 pt-36 tablet:px-8 desktop:px-10">
        <SectionLabel text="(Portfolio 26©)" className="mb-4 text-gray-3" />
        <h1 className="text-[64px] font-semibold leading-none tracking-[-3px] tablet:text-[96px] desktop:text-[140px]">
          <StaggerText text="Work" split="char" stagger={0.03} trigger="appear" />
          <sup className="ml-3 align-super text-[16px] font-medium tracking-normal text-gray-4">
            ({PROJECTS.length})
          </sup>
        </h1>
      </section>

      <div className="relative">
        <section className="bg-bg-gray px-3 pb-24 pt-10 desktop:px-3">
          <div className="flex flex-col gap-16">
            {PROJECTS.map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                data-cursor="work"
                className="group block"
              >
                <div className="overflow-hidden rounded-[7px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.cover}
                    alt={p.title}
                    width={2000}
                    height={1200}
                    className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between px-1">
                  <h2 className="text-[26px] font-semibold tracking-tight">{p.title}</h2>
                  <p className="text-sm text-gray-4">
                    {p.client} {p.year}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <CurveDivider tone="white" />
      </div>
    </main>
  );
}
