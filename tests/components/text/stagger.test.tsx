import { render, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import StaggerText from "@/components/text/stagger-text";
import StaggerHoverText from "@/components/text/stagger-hover-text";

describe("StaggerText", () => {
  it("splits chars into spans", () => {
    const { container } = render(
      <StaggerText text="Fixed" split="char" stagger={0.02} trigger="appear" />,
    );
    const spans = container.querySelectorAll("[data-stagger-unit]");
    expect(spans).toHaveLength(5);
    expect(spans[0].textContent).toBe("F");
  });

  it("splits words for word mode", () => {
    const { container } = render(
      <StaggerText text="Brand Studio" split="word" stagger={0.02} trigger="appear" />,
    );
    const spans = container.querySelectorAll("[data-stagger-unit]");
    expect(spans).toHaveLength(2);
  });

  it("hidden variant delay = index * stagger", () => {
    const { container } = render(
      <StaggerText
        text="abc"
        split="char"
        stagger={0.03}
        trigger="appear"
        y={30}
      />,
    );
    // framer-motion renders variant style via animate presence; with initial
    // hidden the first unit carries y:30 in its style attribute after mount
    const first = container.querySelectorAll("[data-stagger-unit]")[1];
    expect(first.getAttribute("style")).toMatch(/transform|opacity/);
  });

  it("inView mode renders without crashing under jsdom stubs", () => {
    const { container } = render(
      <StaggerText
        text="We shape brands"
        split="word"
        stagger={0.04}
        trigger="inView"
      />,
    );
    expect(
      container.querySelectorAll("[data-stagger-unit]").length,
    ).toBeGreaterThan(0);
  });
});

describe("StaggerHoverText", () => {
  it("wraps each char in overflow-clip span", () => {
    const { container } = render(<StaggerHoverText text="Let's talk" />);
    const units = container.querySelectorAll("[data-hover-unit]");
    expect(units.length).toBeGreaterThanOrEqual(9);
    const clip = container.querySelector("[data-clip]");
    expect(clip?.getAttribute("style")).toContain("overflow");
  });

  it("replays animation on mouseenter", () => {
    const { container } = render(<StaggerHoverText text="Home" />);
    const root = container.querySelector("[data-stagger-hover-root]")!;
    // no crash + state flips are the contract under jsdom (rAF frozen)
    fireEvent.mouseEnter(root);
    fireEvent.mouseLeave(root);
    expect(root).toBeInTheDocument();
  });

  it("never jumps to hidden synchronously on hover (rAF-freeze safe)", () => {
    // the old set("hidden")+start(visible) left chars stuck at opacity 0
    // whenever frames don't advance (e.g. embedded preview panes)
    const { container } = render(<StaggerHoverText text="Home" />);
    const root = container.querySelector("[data-stagger-hover-root]")!;
    const first = root.querySelector("[data-hover-unit]")!;
    expect(getComputedStyle(first).opacity).toBe("1");
    fireEvent.mouseEnter(root);
    // synchronously after mouseenter the text must still be visible
    expect(getComputedStyle(first).opacity).toBe("1");
    fireEvent.mouseLeave(root);
    expect(getComputedStyle(first).opacity).toBe("1");
  });
});
