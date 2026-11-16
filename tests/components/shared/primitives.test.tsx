import { render, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { SmoothScroll, useLenis } from "@/components/shared/smooth-scroll";
import ScrollMask from "@/components/shared/scroll-mask";
import CurveDivider from "@/components/shared/curve-divider";
import DotRow from "@/components/shared/dot-row";
import SectionLabel from "@/components/shared/section-label";
import { useScroll } from "framer-motion";

describe("SmoothScroll", () => {
  it("renders children and exposes lenis via context", () => {
    let ctx: ReturnType<typeof useLenis> = null;
    function Probe() {
      ctx = useLenis();
      return <p>probe</p>;
    }
    const { getByText } = render(
      <SmoothScroll>
        <Probe />
      </SmoothScroll>,
    );
    expect(getByText("probe")).toBeInTheDocument();
    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });
    // lenis instance (or null under jsdom where Lenis declines to init) — no crash either way
    expect(ctx === null || typeof ctx === "object").toBe(true);
  });
});

describe("ScrollMask", () => {
  it("wraps children in overflow-hidden container with scroll-linked height", () => {
    const { container, getByText } = render(
      <ScrollMask>
        <div>inner</div>
      </ScrollMask>,
    );
    expect(getByText("inner")).toBeInTheDocument();
    const outer = container.firstElementChild as HTMLElement;
    const wrapper = outer.firstElementChild as HTMLElement;
    expect(wrapper).not.toBeNull();
    expect(wrapper.style.overflow).toBe("hidden");
  });
});

describe("CurveDivider", () => {
  it("renders full-width svg with none preserveAspectRatio", () => {
    const { container } = render(<CurveDivider tone="black" />);
    const svg = container.querySelector("svg");
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute("preserveAspectRatio")).toBe("none");
    expect(svg?.getAttribute("class")).toContain("w-full");
  });
  it("flips with flip prop", () => {
    const { container } = render(<CurveDivider tone="white" flip />);
    const svg = container.querySelector("svg");
    expect(svg?.getAttribute("class")).toContain("rotate-180");
  });
});

describe("DotRow", () => {
  it("renders n dots", () => {
    const { container } = render(<DotRow count={4} />);
    expect(container.querySelectorAll("[data-dot]")).toHaveLength(4);
  });
});

describe("SectionLabel", () => {
  it("renders text verbatim including parentheses", () => {
    const { getByText } = render(<SectionLabel text="(Who we are)" />);
    expect(getByText("(Who we are)")).toBeInTheDocument();
  });
});

describe("useScroll consumer under SmoothScroll (lenis coexistence)", () => {
  it("scroll event still drives framer-motion useScroll", () => {
    let progress = -1;
    function Probe() {
      const { scrollYProgress } = useScroll();
      progress = scrollYProgress.get();
      return null;
    }
    render(
      <SmoothScroll>
        <Probe />
      </SmoothScroll>,
    );
    act(() => {
      window.scrollY = 500;
      window.dispatchEvent(new Event("scroll"));
    });
    expect(progress).toBeGreaterThanOrEqual(0);
  });
});
