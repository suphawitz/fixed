"use client";

import BlogCard from "@/components/home/blog-card";
import SectionLabel from "@/components/shared/section-label";
import PillButton from "@/components/shared/pill-button";
import StaggerText from "@/components/text/stagger-text";
import { POSTS } from "@/lib/data/posts";

export default function BlogSection() {
  return (
    <section
      data-section="blog"
      className="bg-white px-6 pb-28 pt-24 tablet:px-8 desktop:px-10"
    >
      <div className="mb-14 grid gap-6 tablet:grid-cols-[220px_1fr_auto] tablet:items-end">
        <SectionLabel text="(Blog)" className="text-gray-3" />
        <h2 className="text-[44px] font-semibold leading-none tracking-tight tablet:text-[72px] desktop:text-[88px]">
          <StaggerText text="Smart insights." split="char" stagger={0.02} trigger="inView" />
        </h2>
        <PillButton label="See all" href="/news" variant="dark" />
      </div>

      <div className="grid gap-3 tablet:grid-cols-2 desktop:grid-cols-4">
        {POSTS.map((p) => (
          <BlogCard key={p.slug} post={p} />
        ))}
      </div>
    </section>
  );
}
