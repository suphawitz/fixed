"use client";

import { useState } from "react";
import SectionLabel from "@/components/shared/section-label";
import PillButton from "@/components/shared/pill-button";

const BG =
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=2000&q=80";

/**
 * Source contact block: glass form card over a photo; front-end only —
 * submit is intercepted and does nothing.
 */
export default function ContactSection() {
  const [inquiry, setInquiry] = useState<"Project Inquiry" | "General Inquiry">(
    "Project Inquiry",
  );

  return (
    <section
      data-section="contact"
      className="relative isolate min-h-dvh overflow-hidden"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={BG}
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-black/25" />

      <div className="flex min-h-dvh items-center justify-center px-6 py-24">
        <div className="w-full max-w-[620px] rounded-[12px] border border-white/30 bg-white/25 p-8 backdrop-blur-2xl tablet:p-10">
          <div className="mb-8 flex items-center justify-between">
            <SectionLabel text="(Contact)" className="text-white/80" />
            <div className="flex gap-2">
              {(["Project Inquiry", "General Inquiry"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setInquiry(t)}
                  className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                    inquiry === t
                      ? "bg-ink text-white"
                      : "bg-white/60 text-ink hover:bg-white"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              name="name"
              placeholder="Name"
              className="h-12 rounded-[10px] border border-white/40 bg-white/70 px-4 text-[15px] outline-none placeholder:text-ink/50 focus:border-ink"
            />
            <input
              name="email"
              type="email"
              placeholder="E-mail"
              className="h-12 rounded-[10px] border border-white/40 bg-white/70 px-4 text-[15px] outline-none placeholder:text-ink/50 focus:border-ink"
            />
            <textarea
              name="message"
              rows={4}
              placeholder="Message"
              className="rounded-[10px] border border-white/40 bg-white/70 px-4 py-3 text-[15px] outline-none placeholder:text-ink/50 focus:border-ink"
            />
            <button
              type="submit"
              className="mt-2 h-13 w-full rounded-full bg-ink py-4 text-center text-[15px] font-medium text-white"
            >
              Contact Us
            </button>
          </form>

          <p className="mt-4 text-[13px] text-white/90">
            By contacting us, you accept our{" "}
            <a href="#" className="underline">Terms</a> and{" "}
            <a href="#" className="underline">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
