"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import StaggerHoverText from "@/components/text/stagger-hover-text";
import { HOVER_TWEEN } from "@/lib/motion";

type Props = {
  label: string;
  href?: string;
  variant?: "dark" | "light";
  dataCursor?: string;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
};

export default function PillButton({
  label,
  href,
  variant = "dark",
  dataCursor,
  className = "",
  onClick,
}: Props) {
  const tone =
    variant === "dark"
      ? "bg-ink text-white"
      : "bg-white text-ink border border-ink/10";
  const inner = (
    <motion.span
      data-pill
      className={`inline-flex items-center justify-center rounded-full px-7 py-3.5 text-[15px] font-medium ${tone}`}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      transition={HOVER_TWEEN}
      style={{ display: "inline-flex", willChange: "transform" }}
    >
      <StaggerHoverText text={label} />
    </motion.span>
  );

  if (href) {
    return (
      <Link
        href={href}
        data-cursor={dataCursor}
        onClick={onClick}
        className={`inline-block ${className}`}
      >
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" data-cursor={dataCursor} onClick={onClick} className={`inline-block ${className}`}>
      {inner}
    </button>
  );
}
