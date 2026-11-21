import { render, act } from "@testing-library/react";
import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";
import FlipCard from "@/components/home/flip-card";
import Stats from "@/components/home/stats";
import Testimonials from "@/components/home/testimonials";
import { STATS, TESTIMONIALS, STATS_HEADING, STATS_INTRO } from "@/lib/data/content";

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

describe("FlipCard", () => {
  it("shows front content initially", () => {
    const { container } = render(
      <FlipCard
        front={<div>FRONT</div>}
        back={<div>BACK</div>}
        autoMs={3000}
      />,
    );
    expect(container.textContent).toContain("FRONT");
    expect(container.textContent).toContain("BACK"); // back rendered but rotated away
    expect(container.querySelector("[data-flip-root]")!.getAttribute("style")).toMatch(/perspective/);
  });

  it("flips after autoMs (3s default) with progress parity", () => {
    const { container } = render(
      <FlipCard front={<div>F1</div>} back={<div>B1</div>} autoMs={3000} />,
    );
    const root = container.querySelector("[data-flip-root]")!;
    expect(root.getAttribute("data-flipped")).toBe("false");
    act(() => {
      vi.advanceTimersByTime(3100);
    });
    expect(root.getAttribute("data-flipped")).toBe("true");
    act(() => {
      vi.advanceTimersByTime(3100);
    });
    expect(root.getAttribute("data-flipped")).toBe("false");
  });

  it("deterministic SSR html", () => {
    const a = render(
      <FlipCard front={<div>F</div>} back={<div>B</div>} autoMs={3000} />,
    ).container.innerHTML;
    const b = render(
      <FlipCard front={<div>F</div>} back={<div>B</div>} autoMs={3000} />,
    ).container.innerHTML;
    expect(a).toBe(b);
  });
});

describe("Stats", () => {
  it("heading + intro + 4 cards from data", () => {
    const { container } = render(<Stats />);
    expect(container.textContent).toContain(STATS_HEADING);
    expect(container.textContent).toContain(STATS_INTRO);
    expect(container.textContent).toContain("$174M");
    expect(container.textContent).toContain("92%");
    expect(container.textContent).toContain("+320");
    expect(container.textContent).toContain("88%");
    expect(container.querySelectorAll("[data-stat-card]")).toHaveLength(4);
  });

  it("progress dots per card", () => {
    const { container } = render(<Stats />);
    expect(container.querySelectorAll("[data-flip-dot]").length).toBe(8);
  });
});

describe("Testimonials", () => {
  it("renders single cycling quote card with authors", () => {
    const { container } = render(<Testimonials />);
    // one quote card at a time (AnimatePresence cycle), 4 entries cycle
    const quotes = container.querySelectorAll("[data-testimonial]");
    expect(quotes).toHaveLength(1);
    expect(quotes[0].getAttribute("data-quote-index")).toBe("0");
    expect(container.textContent).toContain("Camila Verga");
    expect(container.textContent).toContain("(Testimonials)");
    // avatar rail shows all authors (photos have empty alt)
    expect(
      container.querySelectorAll("img[alt]:not([alt=''])").length,
    ).toBe(TESTIMONIALS.length);
  });

  it("quote advances on interval", () => {
    const { container } = render(<Testimonials />);
    const before = container
      .querySelector("[data-testimonial]")!
      .getAttribute("data-quote-index");
    expect(before).toBe("0");
    act(() => {
      vi.advanceTimersByTime(4100);
    });
    // AnimatePresence holds the exiting node under fake timers, so read the
    // cycle from the avatar rail: the active avatar (opacity-100) moves to #2
    const avatars = [
      ...container.querySelectorAll("img[alt]:not([alt=''])"),
    ];
    const active = avatars.findIndex((a) =>
      a.className.includes("opacity-100"),
    );
    expect(active).toBe(1);
  });
});
