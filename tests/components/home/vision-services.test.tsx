import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Vision from "@/components/home/vision";
import Services from "@/components/home/services";
import { SERVICES } from "@/lib/data/content";

describe("Vision", () => {
  it("has dark section with source trigger ids", () => {
    const { container } = render(<Vision />);
    for (const id of [
      "vision-img-1",
      "vision-img-2",
      "vision-img-opacity",
      "vision-text",
    ]) {
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    }
    expect(container.textContent).toContain("(Our Vision)");
    expect(container.textContent).toContain("(Scroll for more)");
  });

  it("renders two scroll-reveal images", () => {
    const { container } = render(<Vision />);
    expect(container.querySelectorAll("[data-vision-img]")).toHaveLength(2);
  });
});

describe("Services", () => {
  it("renders 5 rows with ids service-001..005 + service-end marker", () => {
    const { container } = render(<Services />);
    expect(container.querySelector("#service-001")).not.toBeNull();
    expect(container.querySelector("#service-005")).not.toBeNull();
    expect(container.querySelector("#service-end")).not.toBeNull();
    const rows = container.querySelectorAll("[data-service-row]");
    expect(rows).toHaveLength(5);
  });

  it("exact source copy in order", () => {
    const { container } = render(<Services />);
    const titles = [...container.querySelectorAll("[data-service-row]")].map(
      (r) => r.querySelector("[data-service-title]")!.textContent,
    );
    expect(titles).toEqual(SERVICES.map((s) => s.title));
  });

  it("rows are motion-wired with hover blue", () => {
    const { container } = render(<Services />);
    const first = container.querySelector("[data-service-title]")!;
    expect(first.className).toContain("group-hover:text-[rgb(0,153,255)]");
    const row = container.querySelector("[data-service-row]")!;
    // scroll-linked color transform applies an initial inline color
    expect(row.getAttribute("style")).toMatch(/color/);
    expect(container.querySelector("[data-service-highlight]")).not.toBeNull();
  });

  it("Get Started pill present", () => {
    const { container } = render(<Services />);
    expect(container.textContent).toContain("Get\u00A0Started");
  });
});
