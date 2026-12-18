
import { useId } from "react";
import { motion, useReducedMotion, type Transition } from "motion/react";
import main_logo from "@/assets/logo/lab-logo.png";

export type SmartLabLoaderProps = {
  logoSrc?: string;
  width?: string | number;
  className?: string;
  label?: string;
  gradientColors?: [string, string, string];
};

const DRAW = 1.5;
const HOLD = 0.1;
const ERASE = 1.5;

const LOOP_SECONDS = DRAW + HOLD + ERASE;

const DRAW_END = DRAW / LOOP_SECONDS;
const ERASE_START = (DRAW + HOLD) / LOOP_SECONDS;

const PHASE_TIMES = [
  0,
  DRAW_END,
  ERASE_START,
  1,
];

const BOOK_PATH =
  "M 442 492 " +
  "C 390 455, 250 440, 66 458 " +
  "C 37 390, 31 170, 54 57 " +
  "C 190 9, 345 38, 442 105 " +
  "C 539 38, 694 9, 830 57 " +
  "C 853 170, 847 390, 818 458 " +
  "C 634 440, 494 455, 442 492";

const lineTransition: Transition = {
  duration: LOOP_SECONDS,
  times: PHASE_TIMES,
  ease: ["easeInOut", "linear", "easeInOut"],
  repeat: Infinity,
  repeatType: "loop",
};

export function SmartLabLoader({
  logoSrc = main_logo,
  width = "min(44vw, 300px)",
  className,
  label = "SMaRT Lab loading",
  gradientColors = [
    "#326494",
    "#09ac00",
    "#326494",
  ],
}: SmartLabLoaderProps) {
  const instanceId = useId().replace(/:/g, "");

  const gradientId = `smartlab-gradient-${instanceId}`;
  const glowId = `smartlab-glow-${instanceId}`;

  const reduceMotion = useReducedMotion();

  return (
    <div
      className={className}
      role="status"
      aria-label={label}
      aria-live="polite"
      style={{
        width,
        aspectRatio: "884 / 520",
        position: "relative",
        display: "block",
        marginInline: "auto",
        isolation: "isolate",
      }}
    >
      {/* Logo pop-up / pop-down - unchanged */}
      <motion.img
        src={logoSrc}
        alt=""
        draggable={false}
        initial={false}
        animate={
          reduceMotion
            ? {
                scale: 1,
                y: 0,
              }
            : {
                scale: [0.88, 1, 1, 0.88],
                y: [8, 0, 0, 8],
              }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : {
                duration: LOOP_SECONDS,
                times: PHASE_TIMES,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "loop",
              }
        }
        style={{
          position: "absolute",
          width: "60%",
          height: "auto",
          left: "20%",
          top: "23%",
          objectFit: "contain",
          userSelect: "none",
          pointerEvents: "none",
          transformOrigin: "center center",
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 884 520"
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          overflow: "visible",
          pointerEvents: "none",
        }}
      >
        <defs>
          {/* Three-color configurable gradient */}
          <linearGradient
            id={gradientId}
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            <stop
              offset="0%"
              stopColor={gradientColors[0]}
            />
            <stop
              offset="50%"
              stopColor={gradientColors[1]}
            />
            <stop
              offset="100%"
              stopColor={gradientColors[2]}
            />
          </linearGradient>

          {/* Glow filter */}
          <filter
            id={glowId}
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
          >
            <feGaussianBlur
              stdDeviation="6"
              result="blur"
            />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {reduceMotion ? (
          <>
            {/* Static glow */}
            <path
              d={BOOK_PATH}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="23"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter={`url(#${glowId})`}
              opacity={0.35}
            />

            {/* Static main line */}
            <path
              d={BOOK_PATH}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : (
          <>
            {/* Animated glow stroke */}
            <motion.path
              d={BOOK_PATH}
              pathLength={1}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="23"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1 1"
              filter={`url(#${glowId})`}
              opacity={0.35}
              initial={{
                strokeDashoffset: 1,
              }}
              animate={{
                strokeDashoffset: [1, 0, 0, -1],
              }}
              transition={lineTransition}
            />

            {/* Animated main stroke */}
            <motion.path
              d={BOOK_PATH}
              pathLength={1}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1 1"
              initial={{
                strokeDashoffset: 1,
              }}
              animate={{
                strokeDashoffset: [1, 0, 0, -1],
              }}
              transition={lineTransition}
            />
          </>
        )}
      </svg>
    </div>
  );
}

export default SmartLabLoader;
