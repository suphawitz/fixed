"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { HOVER_TWEEN } from "@/lib/motion";

export default function UnderlineButton({
  label,
  className = "",
  onClick,
}: {
  label: string;
  className?: string;
  onClick?: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`inline-block text-[15px] font-medium ${className}`}
    >
      {label}
      <motion.span
        data-underline-bar
        className="block h-px bg-current"
        style={{ originX: 0 }}
        animate={{ width: hovered ? "100%" : "0%" }}
        transition={HOVER_TWEEN}
      />
    </button>
  );
}
