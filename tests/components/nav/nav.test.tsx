import { render, act, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import TopNav from "@/components/nav/top-nav";
import MobileMenu from "@/components/nav/mobile-menu";
import FloatingNav, {
  useSmartFloatingNav,
} from "@/components/nav/floating-nav";
import { NAV_SPRING } from "@/lib/motion";

// pathname is mocked per-test; default to home
const mockPathname = { current: "/" };
vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname.current,
}));

describe("TopNav", () => {
  beforeEach(() => {
    mockPathname.current = "/";
  });

  it("renders brand, 5 items, hamburger", () => {
    const { container } = render(<TopNav />);
    expect(container.textContent).toContain("Fixed™");
    const links = container.querySelectorAll("[data-nav-item]");
    expect(links).toHaveLength(5);
    expect(container.querySelector("[data-hamburger]")).not.toBeNull();
  });

  it("inverts nav text on dark pages (contact photo bg)", () => {
    mockPathname.current = "/contact";
    const { container } = render(<TopNav />);
    const header = container.querySelector("[data-top-nav]")!;
    expect(header.getAttribute("data-nav-theme")).toBe("dark");
    expect(header.className).toContain("text-white");
    expect(header.className).not.toContain("backdrop-blur"); // not scrolled yet
  });

  it("keeps ink text on light pages", () => {
    const { container } = render(<TopNav />);
    const header = container.querySelector("[data-top-nav]")!;
    expect(header.getAttribute("data-nav-theme")).toBe("light");
    expect(header.className).toContain("text-ink");
  });

  it("highlights the active page with an underline", () => {
    mockPathname.current = "/studio";
    const { container } = render(<TopNav />);
    const active = container.querySelector('[data-nav-item][href="/studio"]')!;
    expect(active.getAttribute("data-active")).toBe("true");
    expect(active.className).toContain("border-b-2");
    const inactive = container.querySelector('[data-nav-item][href="/"]')!;
    expect(inactive.getAttribute("data-active")).toBe("false");
    expect(inactive.className).toContain("border-transparent");
  });

  it("gains bg blur once the page is scrolled down", () => {
    const { container } = render(<TopNav />);
    const header = () => container.querySelector("[data-top-nav]")!;
    expect(header().getAttribute("data-scrolled")).toBe("false");
    Object.defineProperty(window, "scrollY", { value: 60, configurable: true });
    fireEvent.scroll(window);
    expect(header().getAttribute("data-scrolled")).toBe("true");
    expect(header().className).toContain("backdrop-blur");
  });

  it("scrolled blur restores contrast on dark pages too", () => {
    mockPathname.current = "/contact";
    const { container } = render(<TopNav />);
    const header = container.querySelector("[data-top-nav]")!;
    Object.defineProperty(window, "scrollY", { value: 60, configurable: true });
    fireEvent.scroll(window);
    expect(header.className).toContain("backdrop-blur");
    expect(header.className).toContain("text-ink"); // dark text on white blur bg
    expect(header.getAttribute("data-nav-theme")).toBe("dark"); // page theme recorded
  });
});

describe("MobileMenu", () => {
  it("overlay renders links when open", () => {
    const { container } = render(<MobileMenu open onClose={() => {}} />);
    const links = container.querySelectorAll("[data-nav-item]");
    expect(links).toHaveLength(5);
    expect(container.querySelector("[data-menu-overlay]")).not.toBeNull();
  });

  it("stays mounted on link click so the exit animation can play after navigation", () => {
    const { container } = render(<MobileMenu open onClose={() => {}} />);
    // click a menu link — navigation happens first; the overlay must not
    // be yanked out synchronously (that kills the exit animation)
    fireEvent.click(
      container.querySelector('[data-nav-item][href="/studio"]')!,
    );
    expect(container.querySelector("[data-menu-overlay]")).not.toBeNull();
  });
});

describe("useSmartFloatingNav", () => {
  it("reveals on scroll-up outside hero, hides on scroll-down", () => {
    // capture the IntersectionObserver callback registered for #hero
    const ioCallbacks: Array<(entries: Array<{ isIntersecting: boolean }>) => void> = [];
    class IO {
      constructor(cb: never) {
        ioCallbacks.push(cb as never);
      }
      observe() {}
      disconnect() {}
      unobserve() {}
      takeRecords() {
        return [];
      }
    }
    (window as never as Record<string, unknown>).IntersectionObserver = IO;

    let result: { initial: unknown; animate: unknown; transition: unknown } | null = null;
    function Probe() {
      result = useSmartFloatingNav() as never;
      return null;
    }
    render(<Probe />);

    // hero not intersecting
    act(() => {
      ioCallbacks.forEach((cb) => cb([{ isIntersecting: false }]));
      let y = 1000;
      Object.defineProperty(window, "scrollY", { value: y, configurable: true });
      window.dispatchEvent(new Event("scroll"));
      // scroll up
      y = 900;
      Object.defineProperty(window, "scrollY", { value: y, configurable: true });
      window.dispatchEvent(new Event("scroll"));
    });
    expect(result!.animate).toEqual({ y: 0, opacity: 1 });
    expect(result!.transition).toEqual(NAV_SPRING);

    // scroll down → hide
    act(() => {
      Object.defineProperty(window, "scrollY", { value: 1200, configurable: true });
      window.dispatchEvent(new Event("scroll"));
    });
    expect(result!.animate).toEqual({ y: 120, opacity: 0 });
  });

  it("stays hidden while hero is intersecting", () => {
    const ioCallbacks: Array<(entries: Array<{ isIntersecting: boolean }>) => void> = [];
    class IO2 {
      constructor(cb: never) {
        ioCallbacks.push(cb as never);
      }
      observe() {}
      disconnect() {}
      unobserve() {}
      takeRecords() {
        return [];
      }
    }
    (window as never as Record<string, unknown>).IntersectionObserver = IO2;
    Object.defineProperty(window, "scrollY", { value: 0, configurable: true });
    let result: { animate: unknown } | null = null;
    function Probe() {
      result = useSmartFloatingNav() as never;
      return null;
    }
    const { container } = render(
      <>
        <section id="hero" />
        <Probe />
      </>,
    );
    void container;
    act(() => {
      ioCallbacks.forEach((cb) => cb([{ isIntersecting: true }]));
      Object.defineProperty(window, "scrollY", { value: 500, configurable: true });
      window.dispatchEvent(new Event("scroll"));
      Object.defineProperty(window, "scrollY", { value: 100, configurable: true });
      window.dispatchEvent(new Event("scroll"));
    });
    expect(result!.animate).toEqual({ y: 120, opacity: 0 });
  });
});
