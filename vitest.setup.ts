import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// next/font mock — returns stable variable so layout tests can assert it
vi.mock("next/font/google", () => ({
  Inter: () => ({ variable: "--font-inter", className: "", style: {} }),
}));

// jsdom missing browser APIs (framer-motion / nav components rely on these)
if (typeof window !== "undefined") {
  if (!window.matchMedia) {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
  }

  class MockIntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  if (!window.IntersectionObserver) {
    (window as never as Record<string, unknown>).IntersectionObserver =
      MockIntersectionObserver;
  }

  class MockResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  if (!window.ResizeObserver) {
    (window as never as Record<string, unknown>).ResizeObserver =
      MockResizeObserver;
  }

  if (!window.scrollTo) {
    window.scrollTo = vi.fn();
  }

  if (!window.requestAnimationFrame) {
    window.requestAnimationFrame = ((cb: (t: number) => void) =>
      setTimeout(() => cb(performance.now()), 16)) as unknown as typeof window.requestAnimationFrame;
    window.cancelAnimationFrame = ((id: number) =>
      clearTimeout(id)) as unknown as typeof window.cancelAnimationFrame;
  }
}
