"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type Lenis from "lenis";

const LenisContext = createContext<Lenis | null>(null);

export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}

/**
 * Lenis smooth scroll wrapper (source bundles darkroom.engineering's
 * Smooth Scroller). Native scroll remains the driver so framer-motion
 * useScroll consumers keep working.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    let instance: Lenis | null = null;
    let cancelled = false;
    import("lenis")
      .then(({ default: LenisCtor }) => {
        if (cancelled) return;
        instance = new LenisCtor({
          lerp: 0.12,
          smoothWheel: true,
          syncTouch: false,
        });
        const raf = (time: number) => {
          instance?.raf(time);
          rafRef.current = requestAnimationFrame(raf);
        };
        rafRef.current = requestAnimationFrame(raf);
        setLenis(instance);
      })
      .catch(() => setLenis(null));
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafRef.current);
      instance?.destroy();
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
  );
}
