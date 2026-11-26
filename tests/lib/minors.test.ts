import { describe, it, expect } from "vitest";
import { POSTS } from "@/lib/data/posts";
import { generateStaticParams, dynamicParams } from "@/app/work/[slug]/page";

describe("review minors", () => {
  it("posts carry excerpts", () => {
    for (const p of POSTS) expect(p.excerpt.length).toBeGreaterThan(20);
  });

  it("work detail is SSG-only (unknown slugs excluded)", () => {
    expect(dynamicParams).toBe(false);
    expect(generateStaticParams().length).toBe(4);
  });
});
