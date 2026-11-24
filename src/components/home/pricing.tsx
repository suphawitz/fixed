"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PRICING, PRICING_HEADING, FAQ_ITEMS } from "@/lib/data/content";
import SectionLabel from "@/components/shared/section-label";
import PillButton from "@/components/shared/pill-button";
import { HOVER_TWEEN } from "@/lib/motion";

export default function Pricing() {
  return (
    <div data-pricing-wrapper className="hidden tablet:block">
      <section
        data-section="pricing"
        className="bg-bg-gray px-8 pb-28 pt-24 desktop:px-10"
      >
        <div className="mb-14 flex flex-col gap-6 tablet:flex-row tablet:items-end tablet:justify-between">
          <h2 className="max-w-[520px] text-[40px] font-semibold leading-tight tracking-tight tablet:text-[48px]">
            {PRICING_HEADING}
          </h2>
          <PillButton label="Contact Us" href="/contact" variant="dark" />
        </div>

        <div className="grid gap-3 tablet:grid-cols-2">
          {PRICING.map((plan) => (
            <div
              key={plan.name}
              className="flex flex-col justify-between rounded-[12px] bg-white p-8"
            >
              <div>
                <h3 data-plan-name className="text-[26px] font-semibold tracking-tight">
                  {plan.name}
                </h3>
                <p className="mt-2 max-w-[380px] text-[15px] text-gray-3">
                  {plan.description}
                </p>
                <p className="mt-8 text-[52px] font-semibold tracking-tight">
                  {plan.price}
                  <span className="ml-2 text-[15px] font-medium text-gray-4">
                    / {plan.per}
                  </span>
                </p>
                <p className="mt-8 text-sm font-medium text-gray-3">
                  What's included:
                </p>
                <ul className="mt-3 flex flex-col gap-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[15px]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-10 text-[15px]">
                <span className="text-gray-4">Timeline: </span>
                <span className="font-medium">{plan.timeline}</span>
              </p>
            </div>
          ))}
        </div>

        {/* FAQ — smooth accordion */}
        <div className="mt-20 grid gap-10 tablet:grid-cols-[220px_1fr]">
          <SectionLabel text="(FAQ)" className="text-gray-3" />
          <div className="flex flex-col">
            {FAQ_ITEMS.map((q) => (
              <FaqItem key={q} question={q} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function FaqItem({ question }: { question: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-ink/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-5 text-left text-[17px] font-medium"
        aria-expanded={open}
      >
        {question}
        <motion.span
          className="text-[22px] leading-none text-gray-3"
          animate={{ rotate: open ? 45 : 0 }}
          transition={HOVER_TWEEN}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            data-faq-panel
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "tween", duration: 0.35, ease: [0.44, 0, 0.56, 1] }}
          >
            <p className="max-w-[560px] pb-5 text-[15px] text-gray-3">
              We keep it simple — tell us about the project and we'll map the
              right services, timeline and team to it.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
