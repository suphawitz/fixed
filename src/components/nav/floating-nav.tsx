"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { NAV_ITEMS } from "@/lib/data/content";
import { NAV_SPRING } from "@/lib/motion";

/**
 * Source "smartFloatingNav": hidden while #hero is in view; after that,
 * shows when scrolling up, hides when scrolling down.
 * animate: y 120→0 + opacity, spring 220/28.
 */
export function useSmartFloatingNav() {
  const [scrolledUp, setScrolledUp] = useState(false);
  const [ready, setReady] = useState(false);
  const heroVisible = useRef(true);
  const lastY = useRef(0);

  useEffect(() => {
    const hero = document.getElementById("hero");
    let observer: IntersectionObserver | null = null;
    lastY.current = window.scrollY;
    if (hero) {
      observer = new IntersectionObserver(
        ([entry]) => {
          heroVisible.current = entry.isIntersecting;
          if (heroVisible.current) setScrolledUp(false);
          setReady(true);
        },
        { threshold: 0.1 },
      );
      observer.observe(hero);
    } else {
      heroVisible.current = false;
      setReady(true);
    }

    const onScroll = () => {
      const y = window.scrollY;
      const goingUp = y < lastY.current;
      if (!heroVisible.current && goingUp) {
        setScrolledUp(true);
      } else {
        setScrolledUp(false);
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  return {
    initial: { y: 120, opacity: 0 },
    animate: ready
      ? { y: scrolledUp ? 0 : 120, opacity: scrolledUp ? 1 : 0 }
      : { y: 120, opacity: 0 },
    transition: NAV_SPRING,
  };
}

export default function FloatingNav() {
  const nav = useSmartFloatingNav();

  return (
    <motion.nav
      data-floating-nav
      className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2"
      initial={nav.initial}
      animate={nav.animate}
      transition={nav.transition}
      style={{ willChange: "transform, opacity" }}
    >
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-[#14141466] px-3 py-2 backdrop-blur-xl tablet:gap-4 tablet:px-4">
        {NAV_ITEMS.slice(0, 2).map((item) => (
          <FloatingLink key={item.href} {...item} />
        ))}
        <Link
          href="/"
          className="flex items-center gap-2 rounded-full px-3 py-1.5 text-[14px] font-semibold text-white"
        >
          <span className="h-5 w-5 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ff2244_0%,#7b2ff7_60%,#1b1b1b_100%)]" />
          Fixed<sup className="text-[8px]">™</sup>
        </Link>
        {NAV_ITEMS.slice(3).map((item) => (
          <FloatingLink key={item.href} {...item} />
        ))}
      </div>
    </motion.nav>
  );
}

function FloatingLink({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="rounded-full px-3 py-1.5 text-[14px] font-medium text-white/90 hover:text-white"
    >
      {label}
    </Link>
  );
}
