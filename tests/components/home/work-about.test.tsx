import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import WorkSection from "@/components/home/work-section";
import WhoWeAre from "@/components/home/who-we-are";
import { PROJECTS } from "@/lib/data/projects";

describe("WorkSection", () => {
  it("renders 4 work rows with cursor targets + correct hrefs", () => {
    const { container } = render(<WorkSection />);
    const rows = container.querySelectorAll('[data-cursor="work"]');
    expect(rows).toHaveLength(4);
    const hrefs = [...rows].map((r) => r.getAttribute("href"));
    expect(hrefs).toEqual(PROJECTS.map((p) => `/work/${p.slug}`));
  });

  it("giant Work heading with superscript count", () => {
    const { container } = render(<WorkSection />);
    const h2 = container.querySelector("[data-work-heading]")!;
    expect(h2.textContent).toContain("Work");
    expect(h2.textContent).toContain("4");
  });

  it("client logo strip renders 4 cards + View all work pill", () => {
    const { container } = render(<WorkSection />);
    expect(container.querySelectorAll("[data-client-logo]")).toHaveLength(4);
    // hover-text maps spaces to nbsp (source behavior)
    expect(container.textContent).toContain("View\u00A0all\u00A0work");
  });

  it("heading column is sticky until the section ends", () => {
    const { container } = render(<WorkSection />);
    const col = container.querySelector("[data-work-heading-col]")!;
    expect(col.className).toContain("sticky");
    expect(col.className).toContain("tablet:top-24");
    expect(col.className).toContain("self-start");
  });

  it("work images are reduced in size on desktop", () => {
    const { container } = render(<WorkSection />);
    const img = container.querySelector('[data-cursor="work"] img')!;
    expect(img.className).toContain("tablet:max-w-[580px]");
    expect(img.className).toContain("tablet:ml-auto");
  });
});

describe("WhoWeAre", () => {
  it("renders heading + both cards", () => {
    const { container } = render(<WhoWeAre />);
    const units = [...container.querySelectorAll("[data-stagger-unit]")].map(
      (u) => u.textContent,
    );
    // word-split heading (spaces become margins, not text nodes)
    expect(units.slice(0, 3)).toEqual(["We", "shape", "brands"]);
    expect(container.textContent).toContain("(Team of experts)");
    expect(container.textContent).toContain("(Live collaboration)");
    expect(units.length).toBeGreaterThan(1);
  });

  it("chat card shows Today 17:01 mock", () => {
    const { container } = render(<WhoWeAre />);
    expect(container.textContent).toContain("Today 17:01");
  });
});
