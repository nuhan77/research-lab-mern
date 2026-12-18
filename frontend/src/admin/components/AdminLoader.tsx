"use client";

import { motion, useReducedMotion } from "motion/react";
import { SmartLabLoader } from "@/utils/SmartLabLoader";

/**
 * Full-screen loading state for the admin panel — the same animated mark
 * used by the public site, with an "Admin" caption just below it.
 */
export function AdminLoadingScreen() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[var(--bg-primary)] px-6">
      <SmartLabLoader width="min(28vw, 180px)" label="Loading admin panel" />
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.5, ease: "easeOut" }}
        className="mt-1 pl-[0.4em] font-serif text-lg font-medium uppercase tracking-[0.4em] text-[var(--text-secondary)] select-none"
      >
        Admin
      </motion.p>
    </div>
  );
}
