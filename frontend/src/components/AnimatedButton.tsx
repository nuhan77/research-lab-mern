
import type { CSSProperties } from "react";
import { motion, type Transition } from "motion/react";

export default function AnimatedButton({
  title = "Get Started",
  bgColor = "transparent",
  hoverColor = "#148583", 
  textColor = "#FFFFFF",
  hoverTextColor = "#000000",
  className = "",
  onClick,
}: {
  title?: string;
  bgColor?: string;
  hoverColor?: string;
  textColor?: string;
  hoverTextColor?: string;
  className?: string;
  onClick?: () => void;
}) {
  const fillTransition: Transition = {
    duration: 1,
    ease: [0.4, 0, 0.2, 1],
  };

  // Background expands strictly from left to right.
  const fillVariants = {
    initial: {
      scaleX: 0,
    },
    hover: {
      scaleX: 1,
    },
  };

  // Text overlay keeps the original left-to-right reveal.
  const textRevealVariants = {
    initial: {
      clipPath: "inset(0 100% 0 0)",
    },
    hover: {
      clipPath: "inset(0 0% 0 0)",
    },
  };

  const contentTransition: Transition = {
    duration: 0.6,
    ease: [0.4, 0, 0.2, 1],
  };

  const textVariants = {
    initial: { x: 0 },
    hover: { x: -7 },
  };

  return (
    <motion.button
      type="button"
      initial="initial"
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      style={
        {
          "--bg": bgColor,
          "--hover": hoverColor,
        } as CSSProperties
      }
      className={`
        relative isolate inline-flex
        items-center justify-center
        overflow-hidden
        border-2 border-[var(--hover)]
        bg-[var(--bg)]
        px-8 py-4
        text-base font-semibold uppercase tracking-wider
        rounded-none cursor-pointer
        shadow-none
        ${className}
      `}
    >
      {/* Background fill */}
      <motion.span
        variants={fillVariants}
        transition={fillTransition}
        style={{ transformOrigin: "left center" }}
        className="
          absolute -inset-px z-0
          bg-[var(--hover)]
          pointer-events-none
        "
      />

      {/* Original text */}
      <motion.span
        variants={textVariants}
        transition={contentTransition}
        className="
          relative z-10
          inline-block whitespace-nowrap
        "
        style={{ color: textColor }}
      >
        {title}

        {/* Animated arrow */}
        <motion.span
          variants={{
            initial: {
              width: 0,
              marginLeft: 0,
              opacity: 0,
              x: -6,
            },
            hover: {
              width: 20,
              marginLeft: 8,
              opacity: 1,
              x: 0,
            },
          }}
          transition={contentTransition}
          className="
            absolute left-full top-1/2
            -translate-y-1/2
            inline-flex items-center
            overflow-hidden
            pointer-events-none
          "
          style={{ color: hoverTextColor }}
          aria-hidden="true"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0"
          >
            <path d="M5 12H19" />
            <path d="M12 5L19 12L12 19" />
          </svg>
        </motion.span>
      </motion.span>

      {/* Hover text color overlay */}
      <motion.span
        variants={textRevealVariants}
        transition={fillTransition}
        className="
          absolute inset-0 z-20
          flex items-center justify-center
          pointer-events-none
          overflow-hidden
        "
        aria-hidden="true"
      >
        <motion.span
          variants={textVariants}
          transition={contentTransition}
          className="whitespace-nowrap"
          style={{ color: hoverTextColor }}
        >
          {title}
        </motion.span>
      </motion.span>
    </motion.button>
  );
}
