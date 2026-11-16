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
    expect(link.getAttribute("class")).toContain("rounded-full");
  });

  it("dark variant uses ink background", () => {
    const { getByRole } = render(<PillButton label="Go" variant="dark" />);
    expect(getByRole("link").className).toContain("bg-ink");
  });
});

describe("UnderlineButton", () => {
  it("renders underline bar with hover transition", () => {
    const { container } = render(<UnderlineButton label="Scroll Down" />);
    const bar = container.querySelector("[data-underline-bar]");
    expect(bar?.getAttribute("style")).toMatch(/width/);
  });
});
