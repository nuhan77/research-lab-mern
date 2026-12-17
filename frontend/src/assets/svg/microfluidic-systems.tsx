
import {
  useId,
  useState,
  type CSSProperties,
  type FC,
} from "react";

import { motion, useReducedMotion } from "motion/react";

/* =========================================================
   TYPES
========================================================= */

export type IllustrationTheme = "light" | "dark";

export interface MicrofluidicHeroProps {
  theme: IllustrationTheme;
  className?: string;
  interactive?: boolean;
  background?: string;
}

/* =========================================================
   THEME PALETTES
========================================================= */

const THEME_COLORS = {
  light: {
    surface: "#ffffff",
    surfaceSecondary: "#f5f9fc",
    border: "#dbe5ef",
    grid: "#d5e1ec",

    text: "#172b45",
    muted: "#718096",
    subtle: "#a0aec0",

    channelEdge: "#9eb2c6",
    channelInner: "#f1f6fa",

    cyan: "#0284c7",
    cyanLight: "#38bdf8",

    green: "#059669",
    greenLight: "#34d399",

    amber: "#d97706",
    amberLight: "#fbbf24",
  },

  dark: {
    surface: "#0c1726",
    surfaceSecondary: "#101f31",
    border: "#26384e",
    grid: "#263b52",

    text: "#e2edf8",
    muted: "#8fa4bb",
    subtle: "#60758d",

    channelEdge: "#3b536e",
    channelInner: "#101d2c",

    cyan: "#38bdf8",
    cyanLight: "#7dd3fc",

    green: "#34d399",
    greenLight: "#6ee7b7",

    amber: "#fbbf24",
    amberLight: "#fde68a",
  },
} as const;

/* =========================================================
   MICROCHANNEL GEOMETRY

   Shared coordinates keep all channel layers aligned.
   The mixer now has 7 alternating serpentine bends.
========================================================= */

const PATHS = {
  /* External inlet connections */

  inletTop: "M 0 180 H 132",
  inletSample: "M 0 300 H 132",
  inletBottom: "M 0 420 H 132",

  /* Hydrodynamic focusing */

  sheathTop:
    "M 132 180 H 225 C 263 180 287 200 302 234 L 326 280 C 331 291 343 298 356 298 H 368",

  sheathBottom:
    "M 132 420 H 225 C 263 420 287 400 302 366 L 326 320 C 331 309 343 302 356 302 H 368",

  sample: "M 132 300 H 368",

  /* Expanded serpentine mixing channel */

  mixer: `
    M 368 300
    H 392
    C 408 300 412 288 412 272
    V 188
    C 412 170 424 158 442 158
    H 444
    C 462 158 474 170 474 188
    V 412
    C 474 430 486 442 504 442
    H 506
    C 524 442 536 430 536 412
    V 188
    C 536 170 548 158 566 158
    H 568
    C 586 158 598 170 598 188
    V 412
    C 598 430 610 442 628 442
    H 630
    C 648 442 660 430 660 412
    V 188
    C 660 170 672 158 690 158
    H 692
    C 710 158 722 170 722 188
    V 412
    C 722 430 734 442 752 442
    H 754
    C 772 442 784 430 784 412
    V 188
    C 784 170 796 158 814 158
    H 816
    C 834 158 840 170 840 188
    V 300
  `,

  /* Outlet splitting */

  outletTop:
    "M 840 300 H 862 C 878 300 886 291 895 276 L 924 230 H 1000",

  outletBottom:
    "M 840 300 H 862 C 878 300 886 309 895 324 L 924 370 H 1000",

  /* External outlet tubes extend 56 units underneath the chip,
     matching the 56-unit overlap of the left inlet tubes. */
  externalOutletTop: "M 870 230 H 1000",
  externalOutletBottom: "M 870 370 H 1000",
};

/* =========================================================
   CHANNEL CONFIGURATION
========================================================= */

const CHANNELS = [
  PATHS.sheathTop,
  PATHS.sheathBottom,
  PATHS.sample,
  PATHS.mixer,
  PATHS.outletTop,
  PATHS.outletBottom,
];

const FLOW_PATHS = [
  {
    id: "sheath-top",
    d: PATHS.sheathTop,
    color: "var(--mf-cyan)",
    width: 2,
  },
  {
    id: "sheath-bottom",
    d: PATHS.sheathBottom,
    color: "var(--mf-cyan)",
    width: 2,
  },
  {
    id: "sample",
    d: PATHS.sample,
    color: "var(--mf-amber)",
    width: 2.5,
  },
  {
    id: "mixer",
    d: PATHS.mixer,
    color: "var(--mf-green)",
    width: 2,
  },
  {
    id: "outlet-top",
    d: PATHS.outletTop,
    color: "var(--mf-cyan)",
    width: 2,
  },
  {
    id: "outlet-bottom",
    d: PATHS.outletBottom,
    color: "var(--mf-green)",
    width: 2,
  },
];

/* =========================================================
   PARTICLE CONFIGURATION

   16 droplets in the mixer.
   4 particles in each sheath channel.
   4 particles in each outlet channel.
========================================================= */

const MIXER_DURATION = 13;
const SHEATH_DURATION = 4.5;
const OUTLET_DURATION = 3.5;

const MIXER_PARTICLES = Array.from(
  { length: 16 },
  (_, index) => -(index * (MIXER_DURATION / 16))
);

const SHEATH_PARTICLES = Array.from(
  { length: 4 },
  (_, index) => -(index * (SHEATH_DURATION / 4))
);

const OUTLET_PARTICLES = Array.from(
  { length: 4 },
  (_, index) => -(index * (OUTLET_DURATION / 4))
);

const INLET_PARTICLE_COUNT = 4;

/* =========================================================
   REUSABLE FLUID PORT
========================================================= */

interface PortProps {
  x: number;
  y: number;
  color: string;
  delay?: number;
  reducedMotion: boolean;
}

const FluidPort: FC<PortProps> = ({
  x,
  y,
  color,
  delay = 0,
  reducedMotion,
}) => {
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r="13"
        fill="var(--mf-surface)"
        stroke={color}
        strokeWidth="1.8"
      />

      <motion.circle
        cx={x}
        cy={y}
        r="7"
        fill={color}
        animate={
          reducedMotion
            ? { opacity: 0.4, scale: 1 }
            : {
                opacity: [0.2, 0.65, 0.2],
                scale: [0.85, 1.15, 0.85],
              }
        }
        transition={{
          duration: 2.5,
          repeat: reducedMotion ? 0 : Infinity,
          ease: "easeInOut",
          delay,
        }}
        style={{
          transformBox: "fill-box",
          transformOrigin: "center",
        }}
      />

      <circle
        cx={x}
        cy={y}
        r="2.3"
        fill="var(--mf-surface)"
      />
    </g>
  );
};

/* =========================================================
   MAIN ILLUSTRATION
========================================================= */

export const MicrofluidicHero: FC<MicrofluidicHeroProps> = ({
  theme,
  className = "",
  interactive = true,
  background = "transparent",
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const reducedMotion = useReducedMotion() === true;

  /* Select palette */

  const colors = THEME_COLORS[theme];

  /* Unique SVG IDs */

  const uniqueId = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const gridId = `mf-grid-${uniqueId}`;

  const mixerPathId = `mf-mixer-${uniqueId}`;
  const sheathTopId = `mf-sheath-top-${uniqueId}`;
  const sheathBottomId = `mf-sheath-bottom-${uniqueId}`;
  const outletTopId = `mf-outlet-top-${uniqueId}`;
  const outletBottomId = `mf-outlet-bottom-${uniqueId}`;

  /* Theme variables */

  const themeStyles = {
    "--mf-surface": colors.surface,
    "--mf-surface-secondary": colors.surfaceSecondary,
    "--mf-border": colors.border,
    "--mf-grid": colors.grid,

    "--mf-text": colors.text,
    "--mf-muted": colors.muted,
    "--mf-subtle": colors.subtle,

    "--mf-channel-edge": colors.channelEdge,
    "--mf-channel-inner": colors.channelInner,

    "--mf-cyan": colors.cyan,
    "--mf-cyan-light": colors.cyanLight,

    "--mf-green": colors.green,
    "--mf-green-light": colors.greenLight,

    "--mf-amber": colors.amber,
    "--mf-amber-light": colors.amberLight,
  } as CSSProperties;

  /* =====================================================
     ANIMATION SPEED

     All external inlet particles use this same duration.
     Hover accelerates both the particles and streamlines.
  ===================================================== */

  const flowDuration = isHovered ? 1.15 : 2.4;

  const flowTransition = {
    duration: reducedMotion ? 0 : flowDuration,
    repeat: reducedMotion ? 0 : Infinity,
    ease: "linear" as const,
  };

  const pulseAnimation = reducedMotion
    ? { opacity: 0.4, scale: 1 }
    : {
        opacity: [0.2, 0.7, 0.2],
        scale: [0.85, 1.2, 0.85],
      };

  const pulseTransition = {
    duration: 2.4,
    repeat: reducedMotion ? 0 : Infinity,
    ease: "easeInOut" as const,
  };

  /* =====================================================
     LEFT INLET FLOW PARTICLES

     Four particles per inlet.
     They move from x=0 to x=76, the visible edge of the chip.

     They are rendered above the chip body so they remain
     visible instead of being hidden behind the substrate.
  ===================================================== */

  const inletRows = [
    {
      y: 180,
      color: "var(--mf-cyan)",
    },
    {
      y: 300,
      color: "var(--mf-amber)",
    },
    {
      y: 420,
      color: "var(--mf-cyan)",
    },
  ];

  return (
    <motion.div
      className={`microfluidic-hero relative w-full overflow-hidden select-none ${className}`}
      style={{
        ...themeStyles,
        backgroundColor: background,
      }}
      onHoverStart={() => {
        if (interactive) setIsHovered(true);
      }}
      onHoverEnd={() => setIsHovered(false)}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1000 560"
        width="100%"
        className="block h-auto w-full"
        role="img"
        aria-label="Animated microfluidic lab-on-a-chip system"
      >
        <title>
          Microfluidic Lab-on-a-Chip System
        </title>

        <defs>
          {/* Technical grid */}

          <pattern
            id={gridId}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 H 0 V 28"
              fill="none"
              stroke="var(--mf-grid)"
              strokeWidth="0.8"
            />

            <circle
              cx="0"
              cy="0"
              r="1"
              fill="var(--mf-grid)"
            />
          </pattern>

          {/* Reusable animation paths */}

          <path
            id={mixerPathId}
            d={PATHS.mixer}
            fill="none"
          />

          <path
            id={sheathTopId}
            d={PATHS.sheathTop}
            fill="none"
          />

          <path
            id={sheathBottomId}
            d={PATHS.sheathBottom}
            fill="none"
          />

          <path
            id={outletTopId}
            d={PATHS.outletTop}
            fill="none"
          />

          <path
            id={outletBottomId}
            d={PATHS.outletBottom}
            fill="none"
          />
        </defs>

        {/* ===============================================
            EXTERNAL INLET AND OUTLET TUBING
        =============================================== */}

        <g
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Outer tubing walls */}

          <g
            stroke="var(--mf-channel-edge)"
            strokeWidth="16"
          >
            <path d={PATHS.inletTop} />
            <path d={PATHS.inletSample} />
            <path d={PATHS.inletBottom} />

            <path d={PATHS.externalOutletTop} />
            <path d={PATHS.externalOutletBottom} />
          </g>

          {/* Inner cavities */}

          <g
            stroke="var(--mf-channel-inner)"
            strokeWidth="9"
          >
            <path d={PATHS.inletTop} />
            <path d={PATHS.inletSample} />
            <path d={PATHS.inletBottom} />

            <path d={PATHS.externalOutletTop} />
            <path d={PATHS.externalOutletBottom} />
          </g>

          {/* Base fluid colors */}

          <g strokeWidth="5" opacity="0.35">
            <path
              d={PATHS.inletTop}
              stroke="var(--mf-cyan)"
            />

            <path
              d={PATHS.inletSample}
              stroke="var(--mf-amber)"
            />

            <path
              d={PATHS.inletBottom}
              stroke="var(--mf-cyan)"
            />

            <path
              d={PATHS.externalOutletTop}
              stroke="var(--mf-cyan)"
            />

            <path
              d={PATHS.externalOutletBottom}
              stroke="var(--mf-green)"
            />
          </g>

          {/* Animated external streamlines */}

          <g
            fill="none"
            strokeWidth="2"
            strokeDasharray="5 13"
          >
            <motion.path
              d={PATHS.inletTop}
              stroke="var(--mf-cyan)"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: reducedMotion ? 0 : -48 }}
              transition={flowTransition}
            />

            <motion.path
              d={PATHS.inletSample}
              stroke="var(--mf-amber)"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: reducedMotion ? 0 : -48 }}
              transition={flowTransition}
            />

            <motion.path
              d={PATHS.inletBottom}
              stroke="var(--mf-cyan)"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: reducedMotion ? 0 : -48 }}
              transition={flowTransition}
            />

            <motion.path
              d={PATHS.externalOutletTop}
              stroke="var(--mf-cyan)"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: reducedMotion ? 0 : -48 }}
              transition={flowTransition}
            />

            <motion.path
              d={PATHS.externalOutletBottom}
              stroke="var(--mf-green)"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: reducedMotion ? 0 : -48 }}
              transition={flowTransition}
            />
          </g>
        </g>

        {/* ===============================================
            CHIP HOUSING
        =============================================== */}

        <g id="chip-housing">
          <rect
            x="76"
            y="64"
            width="850"
            height="432"
            rx="24"
            fill="var(--mf-surface)"
            stroke="var(--mf-border)"
            strokeWidth="1.5"
          />

          <rect
            x="90"
            y="78"
            width="822"
            height="404"
            rx="17"
            fill={`url(#${gridId})`}
            opacity="0.55"
          />

          <rect
            x="90"
            y="78"
            width="822"
            height="404"
            rx="17"
            fill="none"
            stroke="var(--mf-border)"
            strokeWidth="0.8"
          />

          {/* Calibration marks */}

          <g
            fill="none"
            stroke="var(--mf-muted)"
            strokeWidth="1"
            opacity="0.6"
          >
            <path d="M 108 98 H 124 M 116 90 V 106" />
            <path d="M 878 98 H 894 M 886 90 V 106" />

            <path d="M 108 462 H 124 M 116 454 V 470" />
            <path d="M 878 462 H 894 M 886 454 V 470" />
          </g>

          {/* Header */}

          <text
            x="125"
            y="111"
            fill="var(--mf-text)"
            fontSize="12"
            fontWeight="700"
            letterSpacing="1.8"
            fontFamily="Inter, system-ui, sans-serif"
          >
            MICROFLUIDIC LAB-ON-A-CHIP
          </text>

          <text
            x="880"
            y="111"
            textAnchor="end"
            fill="var(--mf-muted)"
            fontSize="9"
            letterSpacing="1.3"
            fontFamily="Inter, system-ui, sans-serif"
          >
            FLOW PROCESSING SYSTEM
          </text>

          <line
            x1="120"
            y1="127"
            x2="880"
            y2="127"
            stroke="var(--mf-border)"
            strokeWidth="1"
          />
        </g>

        {/* ===============================================
            MOVING PARTICLES IN LEFT INLET TUBES

            This group is intentionally rendered AFTER
            the chip housing. Otherwise the particles
            would be hidden underneath the chip background.
        =============================================== */}

        {!reducedMotion &&
          inletRows.map((row, rowIndex) =>
            Array.from(
              { length: INLET_PARTICLE_COUNT },
              (_, index) => (
                <motion.circle
                  key={`inlet-flow-${rowIndex}-${index}`}
                  cy={row.y}
                  r={rowIndex === 1 ? 2.5 : 2.2}
                  fill={row.color}
                  initial={{ cx: -3 }}
                  animate={{ cx: 74 }}
                  transition={{
                    duration: flowDuration,
                    repeat: Infinity,
                    ease: "linear",
                    delay: -(
                      index *
                      flowDuration /
                      INLET_PARTICLE_COUNT
                    ),
                  }}
                />
              )
            )
          )}

        {/* ===============================================
            MICROCHANNEL OUTER WALLS
        =============================================== */}

        <g
          fill="none"
          stroke="var(--mf-channel-edge)"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {CHANNELS.map((path, index) => (
            <path
              key={`channel-edge-${index}`}
              d={path}
            />
          ))}
        </g>

        {/* ===============================================
            MICROCHANNEL INNER CAVITIES
        =============================================== */}

        <g
          fill="none"
          stroke="var(--mf-channel-inner)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {CHANNELS.map((path, index) => (
            <path
              key={`channel-inner-${index}`}
              d={path}
            />
          ))}
        </g>

        {/* ===============================================
            FLUID BASE COLORS
        =============================================== */}

        <g
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.3"
        >
          <path
            d={PATHS.sheathTop}
            stroke="var(--mf-cyan)"
          />

          <path
            d={PATHS.sheathBottom}
            stroke="var(--mf-cyan)"
          />

          <path
            d={PATHS.sample}
            stroke="var(--mf-amber)"
          />

          <path
            d={PATHS.mixer}
            stroke="var(--mf-green)"
          />

          <path
            d={PATHS.outletTop}
            stroke="var(--mf-cyan)"
          />

          <path
            d={PATHS.outletBottom}
            stroke="var(--mf-green)"
          />
        </g>

        {/* ===============================================
            ANIMATED INTERNAL STREAMLINES
        =============================================== */}

        <g
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {FLOW_PATHS.map((flow) => (
            <motion.path
              key={flow.id}
              d={flow.d}
              stroke={flow.color}
              strokeWidth={flow.width}
              strokeDasharray="5 14"
              initial={{ strokeDashoffset: 0 }}
              animate={{
                strokeDashoffset: reducedMotion ? 0 : -76,
              }}
              transition={flowTransition}
            />
          ))}
        </g>

        {/* ===============================================
            HYDRODYNAMIC FOCUSING JUNCTION
        =============================================== */}

        <g>
          <circle
            cx="368"
            cy="300"
            r="14"
            fill="var(--mf-surface)"
            stroke="var(--mf-cyan)"
            strokeWidth="1.5"
          />

          <motion.circle
            cx="368"
            cy="300"
            r="8"
            fill="var(--mf-cyan)"
            animate={pulseAnimation}
            transition={pulseTransition}
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
            }}
          />

          <circle
            cx="368"
            cy="300"
            r="2.5"
            fill="var(--mf-surface)"
          />
        </g>

        {/* ===============================================
            FLOW SPLITTING JUNCTION
        =============================================== */}

        <g>
          <circle
            cx="840"
            cy="300"
            r="14"
            fill="var(--mf-surface)"
            stroke="var(--mf-green)"
            strokeWidth="1.5"
          />

          <motion.circle
            cx="840"
            cy="300"
            r="8"
            fill="var(--mf-green)"
            animate={pulseAnimation}
            transition={{
              ...pulseTransition,
              delay: 0.6,
            }}
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
            }}
          />

          <circle
            cx="840"
            cy="300"
            r="2.5"
            fill="var(--mf-surface)"
          />
        </g>

        {/* ===============================================
            SAMPLE DROPLETS THROUGH SERPENTINE MIXER

            Increased from 5 to 16 particles.
        =============================================== */}

        {!reducedMotion && (
          <g>
            {MIXER_PARTICLES.map((offset, index) => (
              <circle
                key={`mixer-droplet-${index}`}
                r="2.8"
                fill="var(--mf-amber)"
              >
                <animateMotion
                  dur={`${MIXER_DURATION}s`}
                  begin={`${offset}s`}
                  repeatCount="indefinite"
                >
                  <mpath href={`#${mixerPathId}`} />
                </animateMotion>
              </circle>
            ))}
          </g>
        )}

        {/* ===============================================
            SHEATH FLUID PARTICLES
        =============================================== */}

        {!reducedMotion && (
          <g>
            {/* Upper sheath */}

            {SHEATH_PARTICLES.map((offset, index) => (
              <circle
                key={`sheath-top-particle-${index}`}
                r="1.8"
                fill="var(--mf-cyan-light)"
              >
                <animateMotion
                  dur={`${SHEATH_DURATION}s`}
                  begin={`${offset}s`}
                  repeatCount="indefinite"
                >
                  <mpath href={`#${sheathTopId}`} />
                </animateMotion>
              </circle>
            ))}

            {/* Lower sheath */}

            {SHEATH_PARTICLES.map((offset, index) => (
              <circle
                key={`sheath-bottom-particle-${index}`}
                r="1.8"
                fill="var(--mf-cyan-light)"
              >
                <animateMotion
                  dur={`${SHEATH_DURATION}s`}
                  begin={`${offset}s`}
                  repeatCount="indefinite"
                >
                  <mpath href={`#${sheathBottomId}`} />
                </animateMotion>
              </circle>
            ))}
          </g>
        )}

        {/* ===============================================
            OUTLET FLUID PARTICLES
        =============================================== */}

        {!reducedMotion && (
          <g>
            {/* Upper outlet */}

            {OUTLET_PARTICLES.map((offset, index) => (
              <circle
                key={`outlet-top-particle-${index}`}
                r="2.5"
                fill="var(--mf-cyan-light)"
              >
                <animateMotion
                  dur={`${OUTLET_DURATION}s`}
                  begin={`${offset}s`}
                  repeatCount="indefinite"
                >
                  <mpath href={`#${outletTopId}`} />
                </animateMotion>
              </circle>
            ))}

            {/* Lower outlet */}

            {OUTLET_PARTICLES.map((offset, index) => (
              <circle
                key={`outlet-bottom-particle-${index}`}
                r="2.5"
                fill="var(--mf-green-light)"
              >
                <animateMotion
                  dur={`${OUTLET_DURATION}s`}
                  begin={`${offset}s`}
                  repeatCount="indefinite"
                >
                  <mpath href={`#${outletBottomId}`} />
                </animateMotion>
              </circle>
            ))}
          </g>
        )}

        {/* ===============================================
            INLET PORTS
        =============================================== */}

        <g id="inlet-ports">
          <FluidPort
            x={132}
            y={180}
            color="var(--mf-cyan)"
            reducedMotion={reducedMotion}
          />

          <FluidPort
            x={132}
            y={300}
            color="var(--mf-amber)"
            delay={0.3}
            reducedMotion={reducedMotion}
          />

          <FluidPort
            x={132}
            y={420}
            color="var(--mf-cyan)"
            delay={0.6}
            reducedMotion={reducedMotion}
          />
        </g>

        {/* ===============================================
            OUTLET PORTS
        =============================================== */}

        <g id="outlet-ports">
          <FluidPort
            x={924}
            y={230}
            color="var(--mf-cyan)"
            delay={0.4}
            reducedMotion={reducedMotion}
          />

          <FluidPort
            x={924}
            y={370}
            color="var(--mf-green)"
            delay={0.8}
            reducedMotion={reducedMotion}
          />
        </g>

        {/* ===============================================
            TECHNICAL LABELS
        =============================================== */}

        <g
          fontFamily="Inter, system-ui, sans-serif"
          fill="var(--mf-muted)"
          fontSize="9"
          fontWeight="600"
          letterSpacing="1"
        >
          <text x="154" y="165">
            SHEATH A
          </text>

          <text x="154" y="287">
            SAMPLE INLET
          </text>

          <text x="154" y="446">
            SHEATH B
          </text>

          <text
            x="900"
            y="207"
            textAnchor="end"
          >
            OUTLET 01
          </text>

          <text
            x="900"
            y="397"
            textAnchor="end"
          >
            OUTLET 02
          </text>
        </g>

        {/* ===============================================
            PROCESS STAGE DIVIDER
        =============================================== */}

        <line
          x1="120"
          y1="462"
          x2="880"
          y2="462"
          stroke="var(--mf-border)"
          strokeWidth="1"
        />

        {/* ===============================================
            PROCESS STAGE LABELS
        =============================================== */}

        <g
          fill="var(--mf-muted)"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="0.65"
          fontFamily="Inter, system-ui, sans-serif"
        >
          <text x="130" y="480">
            01 / HYDRODYNAMIC FOCUSING
          </text>

          <text x="425" y="480">
            02 / SERPENTINE MIXING
          </text>

          <text x="710" y="480">
            03 / FLOW SPLITTING
          </text>
        </g>

        {/* ===============================================
            SCALE INDICATOR
        =============================================== */}

        <g
          stroke="var(--mf-subtle)"
          strokeWidth="1"
          fill="none"
        >
          <path d="M 804 446 H 858 M 804 442 V 450 M 858 442 V 450" />
        </g>

        <text
          x="831"
          y="438"
          textAnchor="middle"
          fill="var(--mf-muted)"
          fontSize="8"
          letterSpacing="0.8"
          fontFamily="Inter, system-ui, sans-serif"
        >
          MICROCHANNEL
        </text>
      </svg>
    </motion.div>
  );
};

export default MicrofluidicHero;
  