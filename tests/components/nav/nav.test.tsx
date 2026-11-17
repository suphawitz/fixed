import { render, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import TopNav from "@/components/nav/top-nav";
import MobileMenu from "@/components/nav/mobile-menu";
import FloatingNav, {
  useSmartFloatingNav,
} from "@/components/nav/floating-nav";
import { NAV_SPRING } from "@/lib/motion";

describe("TopNav", () => {
  it("renders brand, 5 items, hamburger", () => {
    const { container } = render(<TopNav />);
    expect(container.textContent).toContain("Fixed™");
    const links = container.querySelectorAll("[data-nav-item]");
    expect(links).toHaveLength(5);
    expect(container.querySelector("[data-hamburger]")).not.toBeNull();
  });
});

describe("MobileMenu", () => {
  it("overlay renders links when open", () => {
    const { container } = render(<MobileMenu open onClose={() => {}} />);
    const links = container.querySelectorAll("[data-nav-item]");
    expect(links).toHaveLength(5);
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
