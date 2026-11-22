"use client";

import BlogCard from "@/components/home/blog-card";
import SectionLabel from "@/components/shared/section-label";
import StaggerText from "@/components/text/stagger-text";
import { POSTS } from "@/lib/data/posts";

export default function NewsContent() {
  return (
    <main className="bg-white px-6 pb-28 pt-36 tablet:px-8 desktop:px-10">
      <div className="mb-14 grid gap-6 tablet:grid-cols-[220px_1fr] tablet:items-end">
        <SectionLabel text="(News)" className="text-gray-3" />
        <h1 className="text-[44px] font-semibold leading-none tracking-tight tablet:text-[72px] desktop:text-[88px]">
          <StaggerText text="Smart insights." split="char" stagger={0.02} trigger="appear" />
        </h1>
      </div>
      <div className="grid gap-3 tablet:grid-cols-2 desktop:grid-cols-4">
        {POSTS.map((p) => (
          <BlogCard key={p.slug} post={p} />
        ))}
      </div>
    </main>
  );
}
