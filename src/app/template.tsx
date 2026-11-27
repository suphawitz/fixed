"use client";

import { motion } from "framer-motion";
import { HOVER_TWEEN } from "@/lib/motion";

// Re-mounts on navigation — page content fades/slides in and the per-page
// appear staggers replay on every route change.
export default function Template({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <motion.div
      data-page-transition
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={HOVER_TWEEN}
    >
      {children}
    </motion.div>
  );
}
