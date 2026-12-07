
import { useId } from "react";
import type { SVGProps } from "react";

export type ResearchIconName =
  | "microfluidic"
  | "microactuator"
  | "energy"
  | "innovation"
  | "training"
  | "image-processing"
  | "ai";

export interface ResearchIconProps extends SVGProps<SVGSVGElement> {
  name: ResearchIconName;
  size?: number;
  animated?: boolean;
}

export function ResearchIcon({
  name,
  size = 64,
  animated = false,
  className = "",
  ...props
}: ResearchIconProps) {
  const id = useId().replace(/:/g, "");
  const gradientId = `research-gradient-${id}`;
  const accentId = `research-accent-${id}`;

  const gradient = `url(#${gradientId})`;
  const accent = `url(#${accentId})`;

  const icons = {
    microfluidic: (
      <g>
        {/* Chip body */}
        <rect
          x="13"
          y="19"
          width="38"
          height="26"
          rx="4"
          fill="var(--bg-secondary)"
          stroke={gradient}
          strokeWidth="2"
        />

        {/* Microchannels */}
        <g fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" opacity=".7">
          <path d="M19 27 H45" />
          <path d="M19 37 H45" />
        </g>

        {/* Inlet / outlet ports */}
        <g stroke={gradient} strokeWidth="2" strokeLinecap="round">
          <path d="M8 27 H13" />
          <path d="M8 37 H13" />
          <path d="M51 27 H56" />
          <path d="M51 37 H56" />
        </g>

        {/* Fluid droplets flowing through channels */}
        <circle className="icon-pulse" cx="24" cy="27" r="2.2" fill={gradient} />
        <circle className="icon-pulse pulse-delay-1" cx="36" cy="37" r="2.2" fill={accent} />

        {/* Integrated microsensor */}
        <rect
          x="28"
          y="30"
          width="8"
          height="8"
          rx="1.5"
          fill="var(--bg-primary)"
          stroke={gradient}
          strokeWidth="1.5"
        />
      </g>
    ),

    microactuator: (
      <g>
        {/* Fixed anchor wall */}
        <path d="M10 26 V48" stroke={gradient} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M5.5 30 V44" stroke={accent} strokeWidth="1.5" strokeLinecap="round" opacity=".6" />

        {/* Cantilever beam */}
        <rect
          x="10"
          y="36"
          width="34"
          height="6"
          rx="2"
          fill="var(--bg-secondary)"
          stroke={gradient}
          strokeWidth="2"
        />

        {/* Actuator block on the beam */}
        <rect
          x="24"
          y="27"
          width="12"
          height="9"
          rx="1.5"
          fill={gradient}
          opacity=".25"
          stroke={gradient}
          strokeWidth="1.5"
        />

        {/* Displacement arrow */}
        <path
          className="icon-pulse"
          d="M44 30 L52 20 M52 20 H46.5 M52 20 V25.5"
          fill="none"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Output tip */}
        <circle className="icon-pulse pulse-delay-1" cx="44" cy="39" r="2" fill={accent} />
      </g>
    ),

    energy: (
      <g>
        {/* Ambient energy source (sun) */}
        <circle cx="32" cy="14" r="5.5" fill="none" stroke={gradient} strokeWidth="2" />
        <g stroke={gradient} strokeWidth="1.6" strokeLinecap="round">
          <path d="M32 5 V3" />
          <path d="M24 7 L22.6 5.5" />
          <path d="M40 7 L41.4 5.5" />
          <path d="M21.5 14 H19.5" />
          <path d="M42.5 14 H44.5" />
        </g>

        {/* Energy flow into storage */}
        <path
          className="icon-signal"
          d="M32 22 V30"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Storage cell */}
        <rect
          x="21"
          y="30"
          width="22"
          height="14"
          rx="3"
          fill="var(--bg-secondary)"
          stroke={gradient}
          strokeWidth="2"
        />
        <path d="M43 34 H46 V40 H43" fill="none" stroke={gradient} strokeWidth="2" />

        {/* Charge level */}
        <g stroke={accent} strokeWidth="2" strokeLinecap="round">
          <path d="M25 37 H28" />
          <path d="M31 37 H34" />
          <path className="icon-pulse" d="M37 37 H40" />
        </g>

        {/* Output feed */}
        <path d="M32 44 V52" stroke={gradient} strokeWidth="2" strokeLinecap="round" />
      </g>
    ),

    innovation: (
      <g>
        {/* Bulb glass */}
        <path
          d="M32 12 C24 12 19 18 19 25 C19 31 23 34.5 26 38 H38 C41 34.5 45 31 45 25 C45 18 40 12 32 12 Z"
          fill="var(--bg-secondary)"
          stroke={gradient}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Filament */}
        <path
          className="icon-pulse"
          d="M28 26 L31 30 L33 24 L36 28"
          fill="none"
          stroke={accent}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Screw base */}
        <g stroke={gradient} strokeWidth="2" strokeLinecap="round">
          <path d="M27 42 H37" />
          <path d="M28 46 H36" />
          <path d="M30 50 H34" />
        </g>

        {/* Idea spark */}
        <g stroke={accent} strokeWidth="1.8" strokeLinecap="round">
          <path className="icon-pulse pulse-delay-1" d="M50 10 V16" />
          <path className="icon-pulse pulse-delay-1" d="M47 13 H53" />
        </g>
      </g>
    ),

    training: (
      <g>
        {/* Mortarboard */}
        <path
          d="M32 14 L56 24 L32 34 L8 24 Z"
          fill={gradient}
          opacity=".2"
          stroke={gradient}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Cap body */}
        <path
          d="M20 28 V38 C20 43.5 25.5 47 32 47 C38.5 47 44 43.5 44 38 V28"
          fill="var(--bg-secondary)"
          stroke={gradient}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Tassel */}
        <path className="icon-pulse" d="M56 24 V38" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        <circle cx="56" cy="41" r="2.5" fill={accent} />

        {/* Base line */}
        <path d="M22 53 H42" stroke={gradient} strokeWidth="2" strokeLinecap="round" opacity=".6" />
      </g>
    ),

    "image-processing": (
      <g>
        {/* Frame */}
        <rect
          x="12"
          y="16"
          width="40"
          height="32"
          rx="4"
          fill="var(--bg-secondary)"
          stroke={gradient}
          strokeWidth="2"
        />

        {/* Embedded image (landscape) */}
        <circle cx="23" cy="27" r="3.5" fill="none" stroke={accent} strokeWidth="1.5" />
        <path
          d="M16 42 L26 32 L32 38 L40 28 L48 42"
          fill="none"
          stroke={gradient}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Scan line */}
        <path
          className="icon-signal"
          d="M14 31 H50"
          stroke={accent}
          strokeWidth="1.5"
          strokeDasharray="3 4"
          fill="none"
          opacity=".7"
        />

        {/* Feature points */}
        <circle className="icon-pulse" cx="23" cy="27" r="1.5" fill={accent} />
        <circle className="icon-pulse pulse-delay-1" cx="41" cy="24" r="1.5" fill={accent} />
      </g>
    ),

    ai: (
      <g>
        {/* Processing chip */}
        <rect
          x="21"
          y="21"
          width="22"
          height="22"
          rx="4"
          fill="var(--bg-secondary)"
          stroke={gradient}
          strokeWidth="2"
        />

        {/* Central processing symbol */}
        <path
          d="M27 32 H37 M32 27 V37"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Connected nodes */}
        <g fill="var(--bg-secondary)" stroke={gradient} strokeWidth="1.6">
          <circle cx="11" cy="14" r="4" />
          <circle cx="53" cy="14" r="4" />
          <circle cx="11" cy="50" r="4" />
          <circle cx="53" cy="50" r="4" />
        </g>

        {/* Connections */}
        <g
          fill="none"
          stroke={gradient}
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="M14 17 L24 25" />
          <path d="M50 17 L40 25" />
          <path d="M14 47 L24 39" />
          <path d="M50 47 L40 39" />
        </g>

        {/* Signal points */}
        <g fill={accent}>
          <circle className="icon-pulse" cx="11" cy="14" r="1.5" />
          <circle className="icon-pulse pulse-delay-1" cx="53" cy="50" r="1.5" />
        </g>

        {/* Chip pins */}
        <g stroke={gradient} strokeWidth="1.8" strokeLinecap="round">
          <path d="M27 21 V17 M32 21 V17 M37 21 V17" />
          <path d="M27 43 V47 M32 43 V47 M37 43 V47" />
          <path d="M21 27 H17 M21 32 H17 M21 37 H17" />
          <path d="M43 27 H47 M43 32 H47 M43 37 H47" />
        </g>
      </g>
    ),
  };

  const colors = {
    microfluidic: ["#0891B2", "#22D3EE"],
    microactuator: ["#D97706", "#FBBF24"],
    energy: ["#65A30D", "#A3E635"],
    innovation: ["#DB2777", "#F472B6"],
    training: ["#4F46E5", "#818CF8"],
    "image-processing": ["#E11D48", "#FB7185"],
    ai: ["#64748B", "#94A3B8"],
  };

  const [primary, secondary] = colors[name];
  const title = `${name.charAt(0).toUpperCase()}${name.slice(1)} research`;

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      role="img"
      aria-label={title}
      className={`research-icon ${animated ? "is-animated" : ""} ${className}`}
      {...props}
    >
      <title>{title}</title>

      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={primary} />
          <stop offset="100%" stopColor={secondary} />
        </linearGradient>

        <linearGradient id={accentId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={secondary} />
          <stop offset="100%" stopColor={primary} />
        </linearGradient>
      </defs>

      {icons[name]}

      <style>{`
        .research-icon {
          display: block;
          overflow: visible;
          flex-shrink: 0;
        }

        .research-icon .icon-pulse {
          transform-box: fill-box;
          transform-origin: center;
        }

        .research-icon.is-animated .icon-pulse {
          animation: research-pulse 2s ease-in-out infinite;
        }

        .research-icon.is-animated .pulse-delay-1 {
          animation-delay: .5s;
        }

        .research-icon.is-animated .icon-wave {
          stroke-dasharray: 30;
          stroke-dashoffset: 30;
          animation: research-wave 2s ease-in-out infinite;
        }

        .research-icon.is-animated .wave-delay-1 {
          animation-delay: .25s;
        }

        .research-icon.is-animated .wave-delay-2 {
          animation-delay: .5s;
        }

        .research-icon.is-animated .icon-signal {
          stroke-dasharray: 5 5;
          animation: research-flow 1.5s linear infinite;
        }

        .research-icon.is-animated .icon-gripper {
          transform-box: fill-box;
          transform-origin: center;
          animation: research-gripper 2.5s ease-in-out infinite;
        }

        @keyframes research-pulse {
          0%, 100% { opacity: .45; transform: scale(.85); }
          50% { opacity: 1; transform: scale(1.3); }
        }

        @keyframes research-wave {
          0% { stroke-dashoffset: 30; opacity: .35; }
          50% { opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: .35; }
        }

        @keyframes research-flow {
          to { stroke-dashoffset: -20; }
        }

        @keyframes research-gripper {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-5deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .research-icon.is-animated * {
            animation: none !important;
          }
        }
      `}</style>
    </svg>
  );
}
