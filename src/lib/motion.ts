// Motion parameters extracted verbatim from the source site's compiled
// bundles (docs/reference/) — do not "improve" these values.

export const APPEAR_SPRING = { type: "spring", bounce: 0.2, duration: 0.4 } as const;

export const APPEAR_SPRING_2 = { type: "spring", stiffness: 450, damping: 60 } as const;

export const HOVER_TWEEN = {
  type: "tween",
  duration: 0.3,
  ease: [0.44, 0, 0.56, 1],
} as const;

export const CURSOR_SPRING = { type: "spring", bounce: 0, duration: 0.4 } as const;

export const SLIDESHOW_SPRING = { type: "spring", stiffness: 200, damping: 40 } as const;

export const NAV_SPRING = { type: "spring", stiffness: 220, damping: 28 } as const;

export const FLIP_TWEEN = {
  type: "tween",
  duration: 1,
  ease: [0.15, 0.45, 0.15, 1.35],
} as const;

export const STAGGER_HOVER_SPRING = { type: "spring", stiffness: 500, damping: 60 } as const;

export const HERO_APPEAR_DELAYS = { main: 2.2, secondary: 2.8 } as const;
