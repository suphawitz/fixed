import { render } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Template from "@/app/template";

describe("page transition (template.tsx)", () => {
  it("wraps children in a motion container that fades/slides in on mount", () => {
    const { container, getByText } = render(
      <Template>
        <p>page-body</p>
      </Template>,
    );
    const wrapper = container.querySelector("[data-page-transition]")!;
    expect(wrapper).not.toBeNull();
    // framer applies the initial state inline immediately
    expect(wrapper.getAttribute("style")).toMatch(/opacity:\s*0/);
    expect(wrapper.getAttribute("style")).toMatch(/translateY/);
    expect(getByText("page-body")).toBeInTheDocument();
  });

  it("children are still reachable for route content", () => {
    const { container } = render(
      <Template>
        <section data-section="work" />
      </Template>,
    );
    expect(
      container.querySelector('[data-section="work"]'),
    ).not.toBeNull();
  });
});
