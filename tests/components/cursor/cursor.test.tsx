import { render, act, fireEvent } from "@testing-library/react";
import { afterEach, describe, it, expect, vi, beforeEach } from "vitest";
import Cursor from "@/components/cursor/cursor";
import BlogCard from "@/components/home/blog-card";
import { POSTS } from "@/lib/data/posts";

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

  afterEach(() => {
    vi.unstubAllGlobals();
    document.documentElement.classList.remove("fixed-cursor-active");
  });

  it("renders nothing before first pointermove", () => {
    const { container } = render(<Cursor />);
    expect(container.querySelector("[data-cursor-root]")).toBeNull();
  });

  it("hides the native cursor while active (fine pointers only)", () => {
    const { container } = render(<Cursor />);
    act(() => {
      window.dispatchEvent(new Event("pointermove"));
    });
    expect(container.querySelector("[data-cursor-root]")).not.toBeNull();
    expect(document.documentElement.className).toContain(
      "fixed-cursor-active",
    );
  });

  it("never activates on coarse pointers (no mouse-follow on touch)", () => {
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
    expect(document.documentElement.className).not.toContain(
      "fixed-cursor-active",
    );
  });

  it("default state is a solid dot with endpoint-free crosshair lines", () => {
    const { container } = render(<Cursor />);
    act(() => {
      window.dispatchEvent(new Event("pointermove"));
    });
    const crosshair = container.querySelector("[data-cursor-crosshair]")!;
    expect(crosshair.getAttribute("data-cursor-state")).toBe("circle");
    // blend lives on the crosshair layer itself so it inverts against the
    // real page backdrop (black bg → white lines, white bg → black lines)
    expect(crosshair.getAttribute("style")).toMatch(
      /mix-blend-mode:\s*difference/,
    );
    const dot = container.querySelector("[data-cursor-dot]")!;
    expect(dot.className).toContain("rounded-full");
    expect(dot.className).toContain("bg-white");
    const hline = container.querySelector("[data-cursor-line-h]")!;
    expect(hline.className).toContain("w-[6000px]");
    const vline = container.querySelector("[data-cursor-line-v]")!;
    expect(vline.className).toContain("h-[6000px]");
  });

  it("crosshair persists on strip/label states (content on a separate layer)", () => {
    const { container } = render(
      <>
        <Cursor />
        <a data-cursor="work">work</a>
      </>,
    );
    act(() => {
      window.dispatchEvent(new Event("pointermove"));
      const target = document.querySelector("[data-cursor='work']")!;
      const over = new Event("pointerover", { bubbles: true });
      Object.defineProperty(over, "target", { value: target });
      window.dispatchEvent(over);
    });
    // strip renders…
    expect(container.querySelectorAll("[data-cursor-strip-img]")).toHaveLength(
      9,
    );
    // …but the crosshair never disappears
    const crosshair = container.querySelector("[data-cursor-crosshair]")!;
    expect(crosshair).not.toBeNull();
    expect(crosshair.getAttribute("style")).toMatch(
      /mix-blend-mode:\s*difference/,
    );
    expect(
      container.querySelector("[data-cursor-line-h]"),
    ).not.toBeNull();
    // content layer paints without blend so images keep true colors
    // (blend is declared on the content root, the content's parent)
    const content = container.querySelector("[data-cursor-content]")!;
    expect(
      content.parentElement!.getAttribute("style"),
    ).toMatch(/mix-blend-mode:\s*normal/);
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

  it("returns to circle on pointerout, staying put for intra-target moves", () => {
    const { container } = render(
      <>
        <Cursor />
        <a data-cursor="view-work" href="/work">
          <span>thumb</span>
          <span>label</span>
        </a>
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
    // moving between children inside the same target must NOT reset
    act(() => {
      const out = new Event("pointerout", { bubbles: true });
      Object.defineProperty(out, "target", {
        value: document.querySelector("[data-cursor='view-work']")!,
      });
      Object.defineProperty(out, "relatedTarget", {
        value: document.querySelector("[data-cursor='view-work'] span")!,
      });
      window.dispatchEvent(out);
    });
    expect(container.querySelector("[data-cursor-root]")!.getAttribute("data-cursor-state")).toBe("view-work");
    // leaving the target entirely resets
    act(() => {
      const out = new Event("pointerout", { bubbles: true });
      Object.defineProperty(out, "target", {
        value: document.querySelector("[data-cursor='view-work']")!,
      });
      Object.defineProperty(out, "relatedTarget", { value: document.body });
      window.dispatchEvent(out);
    });
    expect(container.querySelector("[data-cursor-root]")!.getAttribute("data-cursor-state")).toBe("circle");
  });

  it("SSR deterministic: two renders produce identical html", () => {
    const a = render(<Cursor />).container.innerHTML;
    const b = render(<Cursor />).container.innerHTML;
    expect(a).toBe(b);
  });

  it("blog cards carry the read-more cursor target", () => {
    const { container } = render(<BlogCard post={POSTS[0]} />);
    expect(container.querySelector("[data-cursor='read-more']")).not.toBeNull();
  });

  it("work strip thumbnails are small crops, not full covers", () => {
    const { container } = render(
      <>
        <Cursor />
        <a data-cursor="work">work</a>
      </>,
    );
    act(() => {
      window.dispatchEvent(new Event("pointermove"));
      const target = document.querySelector("[data-cursor='work']")!;
      const over = new Event("pointerover", { bubbles: true });
      Object.defineProperty(over, "target", { value: target });
      window.dispatchEvent(over);
    });
    const src = container.querySelector("[data-cursor-strip-img]")!.getAttribute("src")!;
    expect(src).toContain("w=140&h=140");
  });
});
