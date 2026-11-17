import { render, act, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import Cursor from "@/components/cursor/cursor";

describe("Cursor", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockImplementation((q: string) => ({
        matches: q.includes("pointer: coarse") ? false : false,
        media: q,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    );
  });

  it("renders nothing before first pointermove", () => {
    const { container } = render(<Cursor />);
    expect(container.querySelector("[data-cursor-root]")).toBeNull();
  });

  it("shows crosshair circle after pointermove", () => {
    const { container } = render(<Cursor />);
    act(() => {
      window.dispatchEvent(new Event("pointermove"));
    });
    const root = container.querySelector("[data-cursor-root]");
    expect(root).not.toBeNull();
    expect(root!.getAttribute("data-cursor-state")).toBe("circle");
    const inner = container.querySelector("[data-cursor-inner]")!;
    expect(inner.getAttribute("style")).toMatch(/mix-blend-mode/);
  });

  it("switches to email label state on pointerover of [data-cursor=email]", () => {
    const { container } = render(
      <>
        <Cursor />
        <a data-cursor="email" href="mailto:x@y.z">
          mail
        </a>
      </>,
    );
    act(() => {
      window.dispatchEvent(new Event("pointermove"));
      const target = document.querySelector("[data-cursor='email']")!;
      const evt = new Event("pointerover", { bubbles: true });
      Object.defineProperty(evt, "target", { value: target });
      window.dispatchEvent(evt);
    });
    const root = container.querySelector("[data-cursor-root]");
    expect(root!.getAttribute("data-cursor-state")).toBe("email");
    expect(container.textContent).toContain("Email");
  });

  it("work state renders 9-image strip", () => {
    const { container } = render(
      <>
        <Cursor />
        <a data-cursor="work">work</a>
      </>,
    );
    act(() => {
      window.dispatchEvent(new Event("pointermove"));
      const target = document.querySelector("[data-cursor='work']")!;
      const evt = new Event("pointerover", { bubbles: true });
      Object.defineProperty(evt, "target", { value: target });
      window.dispatchEvent(evt);
    });
    expect(container.querySelectorAll("[data-cursor-strip-img]")).toHaveLength(
      9,
    );
  });

  it("returns to circle on pointerout", () => {
    const { container } = render(
      <>
        <Cursor />
        <a data-cursor="view-work">vw</a>
      </>,
    );
    act(() => {
      window.dispatchEvent(new Event("pointermove"));
      const target = document.querySelector("[data-cursor='view-work']")!;
      const over = new Event("pointerover", { bubbles: true });
      Object.defineProperty(over, "target", { value: target });
      window.dispatchEvent(over);
    });
    expect(container.querySelector("[data-cursor-root]")!.getAttribute("data-cursor-state")).toBe("view-work");
    act(() => {
      const out = new Event("pointerout", { bubbles: true });
      Object.defineProperty(out, "target", {
        value: document.querySelector("[data-cursor='view-work']")!,
      });
      window.dispatchEvent(out);
    });
    expect(container.querySelector("[data-cursor-root]")!.getAttribute("data-cursor-state")).toBe("circle");
  });

  it("hidden on coarse pointers", () => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockImplementation((q: string) => ({
        matches: q.includes("pointer: coarse"),
        media: q,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      })),
    );
    const { container } = render(<Cursor />);
    act(() => {
      window.dispatchEvent(new Event("pointermove"));
    });
    expect(container.querySelector("[data-cursor-root]")).toBeNull();
  });

  it("SSR deterministic: two renders produce identical html", () => {
    const a = render(<Cursor />).container.innerHTML;
    const b = render(<Cursor />).container.innerHTML;
    expect(a).toBe(b);
  });
});
