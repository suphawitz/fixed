import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import StudioPage, { metadata as studioMeta } from "@/app/studio/page";
import WorkIndexPage, { metadata as workMeta } from "@/app/work/page";
import { generateStaticParams } from "@/app/work/[slug]/page";
import NewsPage, { metadata as newsMeta } from "@/app/news/page";
import ContactPage, { metadata as contactMeta } from "@/app/contact/page";
import WorkDetailContent from "@/components/work/work-detail-content";
import { PROJECTS } from "@/lib/data/projects";
import { POSTS } from "@/lib/data/posts";

describe("inner pages metadata", () => {
  it("each page title is Fixed™ — prefixed", () => {
    expect(studioMeta.title).toContain("Fixed™ —");
    expect(workMeta.title).toContain("Fixed™ —");
    expect(newsMeta.title).toContain("Fixed™ —");
    expect(contactMeta.title).toContain("Fixed™ —");
  });
});

describe("Studio page", () => {
  it("renders stagger heading + b/w portrait", () => {
    const { container } = render(<StudioPage />);
    expect(
      container.querySelectorAll("[data-stagger-unit]").length,
    ).toBeGreaterThan(1);
    expect(container.querySelector("[data-studio-portrait]")).not.toBeNull();
    expect(container.textContent).toContain("(Studio)");
  });
});

describe("Work index", () => {
  it("renders 4 full-width project rows", () => {
    const { container } = render(<WorkIndexPage />);
    const rows = container.querySelectorAll('[data-cursor="work"]');
    expect(rows).toHaveLength(PROJECTS.length);
    expect(container.textContent).toContain("Forma Digital");
  });
});

describe("Work detail", () => {
  it("generateStaticParams returns the 4 slugs", () => {
    expect(generateStaticParams().map((p) => p.slug)).toEqual(
      PROJECTS.map((p) => p.slug),
    );
  });

  it("renders per-char title + hero cover + related works", () => {
    const { container } = render(<WorkDetailContent project={PROJECTS[0]} />);
    // per-char opacity reveal on the title
    const chars = container.querySelectorAll("[data-char]");
    expect(chars.length).toBeGreaterThanOrEqual(
      PROJECTS[0].title.replace(/\s/g, "").length,
    );
    expect(container.querySelector("[data-detail-cover]")).not.toBeNull();
    expect(container.textContent).toContain("Related Works");
    expect(container.textContent).toContain("Nero Vision");
    expect(container.textContent).toContain("(Introduction)");
  });
});

describe("News page", () => {
  it("renders 4 posts", () => {
    const { container } = render(<NewsPage />);
    expect(container.querySelectorAll("[data-blog-card]")).toHaveLength(
      POSTS.length,
    );
    expect(container.textContent).toContain("Smart\u00A0insights.");
  });
});

describe("Contact page", () => {
  it("renders the form section", () => {
    const { container } = render(<ContactPage />);
    expect(container.querySelector("form")).not.toBeNull();
    expect(container.textContent).toContain("(Contact)");
  });
});
