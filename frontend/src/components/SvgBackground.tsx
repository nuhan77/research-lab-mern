"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface SvgBackgroundProps {
  children: ReactNode;
  className?: string;
}

export default function SvgBackground({
  children,
  className = "",
}: SvgBackgroundProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={`relative isolate aspect-[1/0.9] w-full ${className}`}
      aria-hidden="true"
    >
      {/* Organic background shape — not a circle */}
      <motion.div
        className="absolute inset-[7%] z-0"
        style={{
          backgroundColor: "#FED5CF",
          borderRadius: "39% 61% 57% 43% / 45% 42% 58% 55%",
        }}
        animate={
          shouldReduceMotion
            ? { rotate: 0, scale: 1 }
            : {
                rotate: [-2, 1.5, -2],
                scale: [1, 1.025, 1],
              }
        }
        transition={{
          duration: 12,
          repeat: shouldReduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
      />

      {/* SVG illustration */}
      <div className="absolute inset-0 z-10 flex items-center justify-center p-5 sm:p-8">
        {children}
      </div>
    </div>
  );
}