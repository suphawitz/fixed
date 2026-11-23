"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/data/content";
import SectionLabel from "@/components/shared/section-label";
import { HOVER_TWEEN } from "@/lib/motion";

const U = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;

/**
 * Source Testimonials: 3 full-height columns — portrait | white quote
 * card | portrait; the center card cycles quotes every 4s.
 */
export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 4000);
    return () => clearInterval(t);
  }, []);

  const current = TESTIMONIALS[index];

  return (
    <section
      data-section="testimonials"
      className="relative bg-white"
    >
      <div className="grid min-h-dvh grid-rows-[1fr_auto_1fr] tablet:grid-cols-[1fr_1.2fr_1fr] tablet:grid-rows-1">
        {/* left photo */}
        <div className="relative hidden tablet:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={U("photo-1524504388940-b1c1722653e1")}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        {/* quote card */}
        <div className="relative flex flex-col justify-between bg-white px-8 py-12">
          <SectionLabel text="(Testimonials)" className="text-gray-3" />
          <div className="my-10">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={index}
                data-testimonial
                data-quote-index={index}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={HOVER_TWEEN}
              >
                <p data-quote-text className="text-[22px] font-medium leading-snug tracking-tight tablet:text-[26px]">
                  “{current.quote}”
                </p>
                <footer className="mt-6">
                  <p className="text-[15px] font-semibold">{current.author}</p>
                  <p className="text-sm text-gray-4">{current.role}</p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
          <div className="flex gap-2">
            {TESTIMONIALS.map((t, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={t.author}
                src={t.avatar}
                alt={t.author}
                width={40}
                height={40}
                className={`h-10 w-10 rounded-full object-cover transition-opacity ${
                  i === index ? "opacity-100" : "opacity-40"
                }`}
              />
            ))}
          </div>
        </div>

        {/* right photo */}
        <div className="relative hidden tablet:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={U("photo-1534773728080-33d31da27ae5")}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
