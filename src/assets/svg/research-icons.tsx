
import { useId } from "react";
import type { SVGProps } from "react";

export interface ResearchIconProps extends SVGProps<SVGSVGElement> {
  name: "robotics" | "embedded" | "sensing" | "ai" | "power";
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
    robotics: (
      <g>
        {/* Robotic arm base */}
        <path
          d="M17 52 H47 L43 46 H21 Z"
          fill={gradient}
          opacity=".18"
          stroke={gradient}
          strokeWidth="1.6"
        />
        <path d="M32 46 V40" stroke={gradient} strokeWidth="4" />

        {/* Arm segments */}
        <path
          d="M32 40 L23 29 L39 16"
          fill="none"
          stroke={gradient}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Joints */}
        <circle cx="32" cy="40" r="4" fill="var(--bg-primary)" stroke={accent} strokeWidth="2" />
        <circle cx="23" cy="29" r="4" fill="var(--bg-primary)" stroke={accent} strokeWidth="2" />
        <circle cx="39" cy="16" r="3.5" fill="var(--bg-primary)" stroke={accent} strokeWidth="2" />

        {/* Gripper */}
        <g className="icon-gripper">
          <path d="M39 16 L46 10 M39 16 L47 21" stroke={gradient} strokeWidth="3" strokeLinecap="round" />
          <path d="M46 10 L50 12 M47 21 L51 19" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Sensor indicator */}
        <circle cx="39" cy="16" r="1.5" fill="var(--bg-primary)" />
        <circle className="icon-pulse" cx="39" cy="16" r="7" fill="none" stroke={accent} strokeWidth="1" />
      </g>
    ),

    embedded: (
      <g>
        {/* Circuit traces */}
        <g
          fill="none"
          stroke={accent}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity=".65"
        >
          <path d="M13 22 H20 V27" />
          <path d="M51 22 H44 V27" />
          <path d="M13 43 H20 V38" />
          <path d="M51 43 H44 V38" />
          <path d="M32 10 V17" />
          <path d="M32 47 V54" />
        </g>

        {/* Main chip */}
        <rect
          x="19"
          y="19"
          width="26"
          height="26"
          rx="4"
          fill="var(--bg-secondary)"
          stroke={gradient}
          strokeWidth="2"
        />
        <rect
          x="24"
          y="24"
          width="16"
          height="16"
          rx="2"
          fill={gradient}
          opacity=".2"
          stroke={gradient}
          strokeWidth="1"
        />

        {/* Chip center */}
        <path
          d="M29 29 H35 V35 H29 Z"
          fill="none"
          stroke={accent}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Pins */}
        {[-1, 0, 1].map((i) => (
          <g key={i} stroke={gradient} strokeWidth="1.8" strokeLinecap="round">
            <path d={`M${25 + i * 7} 19 V15`} />
            <path d={`M${25 + i * 7} 45 V49`} />
            <path d={`M19 ${25 + i * 7} H15`} />
            <path d={`M45 ${25 + i * 7} H49`} />
          </g>
        ))}

        {/* Data indicator */}
        <circle className="icon-pulse" cx="32" cy="32" r="2" fill={accent} />
      </g>
    ),

    sensing: (
      <g>
        {/* Sensor body */}
        <rect
          x="24"
          y="27"
          width="16"
          height="16"
          rx="4"
          fill="var(--bg-secondary)"
          stroke={gradient}
          strokeWidth="2"
        />
        <circle cx="32" cy="35" r="3" fill={accent} />

        {/* Signal waves */}
        <g
          fill="none"
          stroke={gradient}
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <path className="icon-wave" d="M20 23 Q32 11 44 23" />
          <path className="icon-wave wave-delay-1" d="M14 17 Q32 0 50 17" />
          <path className="icon-wave wave-delay-2" d="M20 49 Q32 61 44 49" />
        </g>

        {/* Measurement signal */}
        <path
          className="icon-signal"
          d="M8 35 H17 L21 30 L25 40 L29 35 H35 L39 31 L43 35 H56"
          fill="none"
          stroke={accent}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Sensor connection */}
        <path d="M32 43 V53" stroke={gradient} strokeWidth="2" strokeLinecap="round" />
        <path d="M27 53 H37" stroke={gradient} strokeWidth="2" strokeLinecap="round" />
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

    power: (
      <g>
        {/* Power converter */}
        <rect
          x="12"
          y="17"
          width="40"
          height="30"
          rx="4"
          fill="var(--bg-secondary)"
          stroke={gradient}
          strokeWidth="2"
        />

        {/* Input */}
        <path d="M7 25 H12 M7 39 H12" stroke={gradient} strokeWidth="2" strokeLinecap="round" />

        {/* Output */}
        <path d="M52 25 H57 M52 39 H57" stroke={gradient} strokeWidth="2" strokeLinecap="round" />

        {/* Power symbol */}
        <path
          d="M35 22 L25 34 H32 L29 42 L40 29 H33 Z"
          fill={accent}
          stroke={accent}
          strokeLinejoin="round"
          strokeWidth="1"
        />

        {/* Energy flow */}
        <path
          className="icon-signal"
          d="M17 52 H47"
          stroke={gradient}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="3 4"
          fill="none"
        />

        {/* Connection points */}
        <circle cx="7" cy="25" r="2" fill={accent} />
        <circle cx="57" cy="25" r="2" fill={accent} />
        <circle cx="7" cy="39" r="2" fill={accent} />
        <circle cx="57" cy="39" r="2" fill={accent} />
      </g>
    ),
  };

  const colors = {
    robotics: ["#0D9488", "#2DD4BF"],
    embedded: ["#2563EB", "#60A5FA"],
    sensing: ["#7C3AED", "#A78BFA"],
    ai: ["#64748B", "#94A3B8"],
    power: ["#16A34A", "#4ADE80"],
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
