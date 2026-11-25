import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Landing from "@/app/page";

describe("Landing assembly", () => {
  it("renders real sections in source order", () => {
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
    // no leftover stubs
    for (const name of names) {
      expect(
        container.querySelector(`[data-section="${name}"]`)!.children.length,
      ).toBeGreaterThan(0);
    }
  });

  it("hero runway ids + 10 circle dividers with source tones", () => {
    const { container } = render(<Landing />);
    expect(container.querySelector("#hero-spacer")).not.toBeNull();
    expect(container.querySelector("#hero-scroll")).not.toBeNull();
    // source has a collapsing circle wrapper after every landing section
    const curves = [...container.querySelectorAll("[data-circle-bite]")];
    expect(curves).toHaveLength(10);
    const tones = curves.map((c) => c.getAttribute("data-curve-tone"));
    // gray×2 (hero→work, work→who-we-are), white×6, black×2 (stats seams)
    expect(tones.filter((t) => t === "gray")).toHaveLength(2);
    expect(tones.filter((t) => t === "white")).toHaveLength(6);
    expect(tones.filter((t) => t === "black")).toHaveLength(2);
    // ellipse geometry: 150% wide, 750px tall, rounded 50%
    const el = curves[0].querySelector("[data-circle-ellipse]")!;
    expect(el.className).toContain("w-[150%]");
    expect(el.getAttribute("style")).toContain("750");
  });

  it("alternating backgrounds: dark sections present", () => {
    const { container } = render(<Landing />);
    const vision = container.querySelector('[data-section="vision"]')!;
    expect(vision.className).toMatch(/ink-dark/);
    const stats = container.querySelector('[data-section="stats"]')!;
    expect(stats.className).toMatch(/bg-ink/);
    const showreel = container.querySelector('[data-section="showreel"]')!;
    expect(showreel.className).toMatch(/bg-ink/);
  });

  it("work rows expose cursor targets on landing", () => {
    const { container } = render(<Landing />);
    expect(container.querySelectorAll('[data-cursor="work"]').length).toBe(4);
  });
});
