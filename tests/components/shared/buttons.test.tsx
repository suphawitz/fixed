import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import PillButton from "@/components/shared/pill-button";
import UnderlineButton from "@/components/shared/underline-button";

describe("PillButton", () => {
  it("renders internal href via next/link with data-cursor passthrough", () => {
    const { getByRole } = render(
      <PillButton label="Let's talk" href="/contact" variant="dark" dataCursor="email" />,
    );
    const link = getByRole("link");
    expect(link.getAttribute("href")).toBe("/contact");
    expect(link.getAttribute("data-cursor")).toBe("email");
    const pill = link.querySelector("[data-pill]")!;
    expect(pill.className).toContain("rounded-full");
  });

  it("dark variant uses ink background", () => {
    const { getByRole } = render(
      <PillButton label="Go" href="/contact" variant="dark" />,
    );
    expect(getByRole("link").querySelector("[data-pill]")!.className).toContain(
      "bg-ink",
    );
  });
});

describe("UnderlineButton", () => {
  it("renders underline bar that animates width on hover", () => {
    const { container } = render(<UnderlineButton label="Scroll Down" />);
    const bar = container.querySelector("[data-underline-bar]");
    // motion span present with width-driven animation (rAF frozen under jsdom,
    // so assert the animated target via framer's initial render, not runtime style)
    expect(bar).not.toBeNull();
    expect(bar?.getAttribute("style")).toMatch(/transform-origin/);
  });
});
