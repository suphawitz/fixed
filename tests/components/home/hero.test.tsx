import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Hero from "@/components/home/hero";
import Landing from "@/app/page";

describe("Hero", () => {
  it("wordmark uses desktop 176px/-8px and phone 75px classes (brand only, no label)", () => {
    const { container } = render(<Hero />);
    const h1 = container.querySelector("h1")!;
    expect(h1.className).toContain("text-[75px]");
    expect(h1.className).toContain("desktop:text-[176px]");
    expect(h1.className).toContain("desktop:tracking-[-8px]");
    // source intro shows just the brand — "Studio" belongs to the card lockup
    expect(h1.textContent).toBe("Fixed™");
    expect(container.textContent).not.toContain("(Design Studio)");
  });

  it("dot row sits ~36% down the intro viewport", () => {
    const { container } = render(<Hero />);
    const dots = container.querySelector("[data-hero-dots]")!;
    expect(dots.className).toContain("top-[36%]");
  });

  it("intro scrolls away naturally, then the card pins through a 300vh runway (never both visible)", () => {
    const { container } = render(<Hero />);
    expect(container.querySelector("#hero")).not.toBeNull();
    // intro: own full-height block in normal flow (scrolls out, no crossfade)
    const intro = container.querySelector("[data-hero-intro]")!;
    expect(intro.className).toContain("h-dvh");
    expect(intro.className).not.toContain("sticky");
    expect(intro.textContent).toContain("Fixed™");
    expect(intro.querySelector("[data-scroll-down]")).not.toBeNull();
    // runway: 300vh with a pinned stage for card + collage
    const spacer = container.querySelector("#hero-spacer")!;
    expect(spacer.className).toContain("h-[300vh]");
    expect(container.querySelector("#hero-scroll")).not.toBeNull();
    const stage = container.querySelector("[data-hero-stage]")!;
    expect(stage.className).toContain("sticky");
    expect(stage.className).toContain("h-dvh");
    // card content lives in the pinned stage only
    expect(stage.textContent).toContain("Web Design");
    // StaggerHoverText maps spaces to nbsp (source behavior: s === ' ' ? '\xA0' : s)
    expect(stage.textContent).toContain("Let\u2019s\u00A0talk");
    expect(stage.textContent).toContain("© 2026 Fixed™ Studio");
    // intro must NOT contain the card content and vice versa
    expect(intro.textContent).not.toContain("Web Design");
  });

  it("Scroll Down pill is hero-scoped (absolute, not fixed)", () => {
    const { container } = render(<Hero />);
    const pill = container.querySelector("[data-scroll-down]")!;
    expect(pill.className).toContain("absolute");
    expect(pill.className).not.toContain("fixed");
  });

  it("collage behind card renders 4 images", () => {
    const { container } = render(<Hero />);
    expect(container.querySelectorAll("[data-hero-collage] img")).toHaveLength(
      4,
    );
  });
});

describe("Landing skeleton", () => {
  it("renders all 11 sections in order + hero ids", () => {
    const { container } = render(<Landing />);
    const names = [...container.querySelectorAll("[data-section]")].map(
      (el) => el.getAttribute("data-section"),
    );
    expect(names).toEqual([
      "hero",
      "work",
      "who-we-are",
      "vision",
      "services",
      "showreel",
      "pricing",
      "testimonials",
      "stats",
      "blog",
      "contact",
    ]);
  });
});
