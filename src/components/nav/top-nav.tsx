"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { NAV_ITEMS } from "@/lib/data/content";
import StaggerHoverText from "@/components/text/stagger-hover-text";
import MobileMenu from "@/components/nav/mobile-menu";
import { HOVER_TWEEN } from "@/lib/motion";

// pages whose hero sits on a dark/photo background — nav flips to white
// text until the scrolled blur restores contrast
const DARK_PAGES = new Set(["/contact"]);

export default function TopNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const darkPage = DARK_PAGES.has(pathname ?? "");
  // page-level theme (used by tests/other UI); the scrolled blur handles
  // the actual visual contrast when the user scrolls
  const theme = darkPage ? "dark" : "light";

  return (
    <>
      <motion.header
        data-top-nav
        data-scrolled={String(scrolled)}
        data-nav-theme={theme}
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 transition-colors duration-300 tablet:px-8 desktop:px-10 ${
          scrolled
            ? "border-b border-ink/5 bg-white/70 text-ink backdrop-blur-xl"
            : `bg-transparent ${darkPage ? "text-white" : "text-ink"}`
        }`}
      >
        <Link href="/" className="text-[17px] font-semibold tracking-tight">
          Fixed<sup className="text-[9px]">™</sup>
        </Link>

        <nav className="hidden items-center gap-12 tablet:flex">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                data-nav-item
                data-active={String(active)}
                className={`border-b-2 pb-0.5 text-[15px] font-medium transition-colors duration-300 ${
                  active
                    ? "border-current opacity-100"
                    : "border-transparent opacity-80 hover:opacity-100"
                }`}
              >
                <StaggerHoverText text={item.label} />
              </Link>
            );
          })}
        </nav>

        <motion.button
          type="button"
          data-hamburger
          aria-label="Menu"
          className="flex h-8 w-8 flex-col items-end justify-center gap-[7px]"
          onClick={() => setOpen((v) => !v)}
          whileTap={{ scale: 0.9 }}
          transition={HOVER_TWEEN}
        >
          <motion.span
            className="block h-[2px] w-8 bg-current"
            animate={open ? { rotate: 45, y: 4.5 } : { rotate: 0, y: 0 }}
            transition={HOVER_TWEEN}
          />
          <motion.span
            className="block h-[2px] w-8 bg-current"
            animate={open ? { rotate: -45, y: -4.5 } : { rotate: 0, y: 0 }}
            transition={HOVER_TWEEN}
          />
        </motion.button>
      </motion.header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
