import { describe, it, expect } from "vitest";
import {
  APPEAR_SPRING,
  APPEAR_SPRING_2,
  HOVER_TWEEN,
  CURSOR_SPRING,
  SLIDESHOW_SPRING,
  NAV_SPRING,
  FLIP_TWEEN,
  STAGGER_HOVER_SPRING,
  HERO_APPEAR_DELAYS,
} from "@/lib/motion";

describe("motion constants (verbatim from source bundles)", () => {
  it("appear springs", () => {
    expect(APPEAR_SPRING).toEqual({
      type: "spring",
      bounce: 0.2,
      duration: 0.4,
    });
    expect(APPEAR_SPRING_2).toEqual({
      type: "spring",
      stiffness: 450,
      damping: 60,
    });
  });

  it("hover tween", () => {
    expect(HOVER_TWEEN).toEqual({
      type: "tween",
      duration: 0.3,
      ease: [0.44, 0, 0.56, 1],
    });
  });

  it("cursor + slideshow springs", () => {
    expect(CURSOR_SPRING).toEqual({ type: "spring", bounce: 0, duration: 0.4 });
    expect(SLIDESHOW_SPRING).toEqual({
      type: "spring",
      stiffness: 200,
      damping: 40,
    });
  });

  it("nav spring", () => {
    expect(NAV_SPRING).toEqual({ type: "spring", stiffness: 220, damping: 28 });
  });

  it("flip tween", () => {
    expect(FLIP_TWEEN).toEqual({
      type: "tween",
      duration: 1,
      ease: [0.15, 0.45, 0.15, 1.35],
    });
  });

  it("stagger hover spring", () => {
    expect(STAGGER_HOVER_SPRING).toEqual({
      type: "spring",
      stiffness: 500,
      damping: 60,
    });
  });

  it("hero appear delays", () => {
    expect(HERO_APPEAR_DELAYS).toEqual({ main: 2.2, secondary: 2.8 });
  });
});
