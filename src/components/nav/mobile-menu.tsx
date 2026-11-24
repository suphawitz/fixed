"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_ITEMS } from "@/lib/data/content";
import StaggerText from "@/components/text/stagger-text";

export default function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  useEffect(() => {
    if (open) onClose();
    // close whenever the route changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          data-menu-overlay
          className="fixed inset-0 z-40 flex flex-col justify-end bg-ink px-6 pb-16 pt-28 text-white tablet:justify-center tablet:px-10"
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ type: "tween", duration: 0.35, ease: [0.44, 0, 0.56, 1] }}
        >
          <nav className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-nav-item
                // no onClick close — the route-change effect below closes it
                // so AnimatePresence gets to play the exit animation
                className="text-[13vw] font-semibold leading-[1.05] tracking-tight tablet:text-6xl"
              >
                <StaggerText text={item.label} split="char" stagger={0.02} trigger="appear" />
              </Link>
            ))}
          </nav>
          <p className="mt-10 text-sm text-white/50">© 2026 Fixed™ Studio</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
