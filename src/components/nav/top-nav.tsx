"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { NAV_ITEMS } from "@/lib/data/content";
import StaggerHoverText from "@/components/text/stagger-hover-text";
import MobileMenu from "@/components/nav/mobile-menu";
import { HOVER_TWEEN } from "@/lib/motion";

export default function TopNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-5 tablet:px-8 desktop:px-10">
        <Link href="/" className="text-[17px] font-semibold tracking-tight">
          Fixed<sup className="text-[9px]">™</sup>
        </Link>

        <nav className="hidden items-center gap-12 tablet:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-nav-item
              className={`text-[15px] font-medium ${
                pathname === item.href ? "opacity-100" : "opacity-80"
              }`}
            >
              <StaggerHoverText text={item.label} />
            </Link>
          ))}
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
            className="block h-[2px] w-8 bg-ink"
            animate={open ? { rotate: 45, y: 4.5 } : { rotate: 0, y: 0 }}
            transition={HOVER_TWEEN}
          />
          <motion.span
            className="block h-[2px] w-8 bg-ink"
            animate={open ? { rotate: -45, y: -4.5 } : { rotate: 0, y: 0 }}
            transition={HOVER_TWEEN}
          />
        </motion.button>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
