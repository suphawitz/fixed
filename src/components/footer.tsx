"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import PillButton from "@/components/shared/pill-button";
import { HOVER_TWEEN } from "@/lib/motion";

/**
 * Source footer: curved dark top edge, "Let's Collaborate" pill,
 * wordmark, newsletter row, legal line.
 */
export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="relative isolate bg-ink text-white">
      {/* curved top edge */}
      <div data-footer-curve className="curve-mask pointer-events-none absolute inset-x-0 -top-px z-10" aria-hidden>
        <svg
          className="block w-full"
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          style={{ height: "clamp(40px, 6vw, 90px)" }}
        >
          <path d="M0,90 H1440 V78 Q720,0 0,78 Z" fill="#141414" />
        </svg>
      </div>

      <div className="px-6 pb-10 pt-32 tablet:px-8 desktop:px-10">
        <div className="flex justify-end">
          <PillButton
            label="Let’s Collaborate"
            href="/contact"
            variant="light"
            dataCursor="email"
          />
        </div>

        <div data-footer-grid className="mt-16 grid gap-12 border-t border-white/10 pt-12 tablet:grid-cols-2">
          <div>
            <p className="text-[28px] font-semibold tracking-tight">
              Fixed<sup className="text-[10px]">™</sup>
            </p>
            <p className="mt-10 text-sm font-medium text-white/60">
              (Newsletter)
            </p>
            <form
              className="mt-6 flex max-w-[420px] items-center gap-2 rounded-full border border-white/20 bg-white/5 p-1.5"
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
            >
              <input
                name="email"
                type="email"
                placeholder="E-mail"
                className="h-10 min-w-0 flex-1 bg-transparent px-4 text-[15px] outline-none placeholder:text-white/50"
              />
              <motion.button
                type="submit"
                className="shrink-0 rounded-full bg-white px-5 py-2.5 text-[14px] font-medium text-ink"
                whileHover={{ scale: 1.04 }}
                transition={HOVER_TWEEN}
              >
                {subscribed ? "Subscribed ✓" : "Subscribe"}
              </motion.button>
            </form>
            <p className="mt-3 flex items-center gap-2 text-[13px] text-white/60">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-white" />
              No noise. Just curated updates.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-8">
            <nav className="flex flex-wrap gap-x-10 gap-y-3 text-[15px]">
              {[
                ["Home", "/"],
                ["Studio", "/studio"],
                ["Work", "/work"],
                ["News", "/news"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <Link key={href} href={href} className="text-white/80 hover:text-white">
                  {label}
                </Link>
              ))}
            </nav>
            <p className="text-[13px] text-white/50">
              © 2026 Fixed™ Studio · Created by{" "}
              <span className="text-white/80">Fixed™ Studio</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
