import { render, fireEvent, act } from "@testing-library/react";
import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";
import Showreel from "@/components/home/showreel";
import Pricing from "@/components/home/pricing";
import { PRICING, PRICING_HEADING, FAQ_ITEMS } from "@/lib/data/content";

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

describe("Showreel", () => {
  it("has video-scale, showreel-text, video-play ids", () => {
    const { container } = render(<Showreel />);
    expect(container.querySelector("#video-scale")).not.toBeNull();
    expect(container.querySelector("#showreel-text")).not.toBeNull();
    expect(container.querySelector("#video-play")).not.toBeNull();
  });

  it("video is muted, loop, playsInline, local source", () => {
    const { container } = render(<Showreel />);
    const video = container.querySelector("video")!;
    // React sets muted as a DOM property (not attribute)
    expect(video.muted).toBe(true);
    expect(video.getAttribute("loop")).not.toBeNull();
    expect(video.getAttribute("playsinline")).not.toBeNull();
    expect(video.querySelector("source")?.getAttribute("src")).toBe(
      "/videos/showreel.mp4",
    );
  });

  it("shows Showreel 26© title", () => {
    const { container } = render(<Showreel />);
    expect(container.textContent).toContain("Showreel 26©");
  });
});

describe("Pricing", () => {
  it("renders 2 plans with exact copy", () => {
    const { container } = render(<Pricing />);
    const names = [...container.querySelectorAll("[data-plan-name]")].map(
      (n) => n.textContent,
    );
    expect(names).toEqual(PRICING.map((p) => p.name));
    expect(container.textContent).toContain(PRICING_HEADING);
    expect(container.textContent).toContain("$2,000");
    expect(container.textContent).toContain("$4,000");
    expect(container.textContent).toContain("1-2 weeks");
  });

  it("hidden on phone (source: hidden-9lobmb)", () => {
    const { container } = render(<Pricing />);
    const wrapper = container.querySelector("[data-pricing-wrapper]")!;
    expect(wrapper.className).toContain("hidden");
    expect(wrapper.className).toContain("tablet:block");
  });

  it("FAQ items rendered", () => {
    const { container } = render(<Pricing />);
    for (const q of FAQ_ITEMS) {
      expect(container.textContent).toContain(q);
    }
  });

  it("FAQ answers expand/collapse with a smooth animated panel", () => {
    const { container, getAllByText } = render(<Pricing />);
    const question = getAllByText(FAQ_ITEMS[0])[0]!;
    // answer hidden initially
    expect(container.textContent).not.toContain(
      "We keep it simple",
    );
    fireEvent.click(question);
    // animated panel mounts with height tween
    const panel = container.querySelector("[data-faq-panel]")!;
    expect(panel.getAttribute("style")).toMatch(/height/);
    expect(container.textContent).toContain("We keep it simple");
    fireEvent.click(question);
    // collapsing: AnimatePresence runs the exit (panel is either removed or
    // frozen at height 0 under fake timers — both prove the exit started)
    act(() => {
      vi.advanceTimersByTime(400);
    });
    const after = container.querySelector("[data-faq-panel]");
    expect(
      after === null || after.getAttribute("style").includes("height: 0"),
    ).toBe(true);
  });
});
