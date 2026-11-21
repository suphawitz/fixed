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

  it("hero runway ids + scroll masks between sections", () => {
    const { container } = render(<Landing />);
    expect(container.querySelector("#hero-spacer")).not.toBeNull();
    expect(container.querySelector("#hero-scroll")).not.toBeNull();
    // scroll masks wrap sections (source ScrollHeightOverride)
    expect(container.querySelectorAll("[data-scroll-mask]").length).toBeGreaterThan(0);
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
