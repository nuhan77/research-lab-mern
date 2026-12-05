import type { SVGProps } from "react";

export interface LogoProps extends SVGProps<SVGSVGElement> {
  variant?: "default" | "monochrome" | "light";
  size?: number;
  ariaLabel?: string;
}

export function Logo({
  variant = "default",
  size = 48,
  className = "",
  ariaLabel = "NEXUS Research Laboratory",
  ...props
}: LogoProps) {
  const colors = {
    default: {
      primary: "var(--accent-primary)",
      secondary: "var(--text-primary)",
      accent: "var(--accent-secondary)",
      glow: "var(--accent-primary)",
    },
    monochrome: {
      primary: "currentColor",
      secondary: "currentColor",
      accent: "currentColor",
      glow: "currentColor",
    },
    light: {
      primary: "#ffffff",
      secondary: "#ffffff",
      accent: "#ffffff",
      glow: "#ffffff",
    },
  };

  const c = colors[variant];

  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role="img"
      aria-label={ariaLabel}
      className={className}
      {...props}
    >
      <title>NEXUS Research Laboratory Logo</title>
      <desc>Stylized NEXUS monogram with interconnected nodes representing interdisciplinary research convergence</desc>
      
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        
        <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={c.primary} />
          <stop offset="100%" stopColor={c.accent} />
        </linearGradient>
        
        <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={c.accent} stopOpacity="0.9" />
          <stop offset="100%" stopColor={c.primary} stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* Outer hexagon frame */}
      <polygon
        points="60,8 110,28 110,92 60,112 10,92 10,28"
        fill="none"
        stroke="url(#primaryGradient)"
        strokeWidth="2.5"
        strokeLinejoin="round"
        filter="url(#glow)"
        opacity={variant === "monochrome" ? 0.6 : 1}
      />

      {/* Central node - the nexus */}
      <circle
        cx="60"
        cy="60"
        r="14"
        fill="url(#nodeGradient)"
        filter="url(#glow)"
      />

      {/* Six connecting nodes forming a hexagon */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const angle = (i * Math.PI) / 3 - Math.PI / 2;
        const radius = 38;
        const x = 60 + radius * Math.cos(angle);
        const y = 60 + radius * Math.sin(angle);
        
        return (
          <g key={i} filter="url(#glow)">
            {/* Connection line */}
            <line
              x1={60}
              y1={60}
              x2={x}
              y2={y}
              stroke="url(#primaryGradient)"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* Outer node */}
            <circle
              cx={x}
              cy={y}
              r="7"
              fill="url(#nodeGradient)"
              stroke={c.primary}
              strokeWidth="1.5"
            />
            {/* Inner dot */}
            <circle
              cx={x}
              cy={y}
              r="2.5"
              fill={c.primary}
              opacity="0.9"
            />
          </g>
        );
      })}

      {/* Subtle pulse ring for animated variant */}
      <circle
        cx="60"
        cy="60"
        r="42"
        fill="none"
        stroke="url(#primaryGradient)"
        strokeWidth="0.5"
        strokeDasharray="8 12"
        opacity="0.3"
        className="logo-pulse-ring"
      />

      {/* NEXUS text mark */}
      <text
        x="60"
        y="105"
        textAnchor="middle"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontSize="9"
        fontWeight="600"
        letterSpacing="3"
        fill={c.secondary}
        opacity={variant === "monochrome" ? 0.7 : 1}
        className="logo-text"
      >
        NEXUS
      </text>
    </svg>
  );
}

export function LogoWordmark({
  variant = "default",
  height = 32,
  className = "",
  ariaLabel = "NEXUS Research Laboratory",
  ...props
}: Omit<LogoProps, "size"> & { height?: number }) {
  const colors = {
    default: { primary: "var(--accent-primary)", secondary: "var(--text-primary)" },
    monochrome: { primary: "currentColor", secondary: "currentColor" },
    light: { primary: "#ffffff", secondary: "#ffffff" },
  };

  const c = colors[variant];

  return (
    <svg
      viewBox="0 0 200 56"
      height={height}
      role="img"
      aria-label={ariaLabel}
      className={className}
      {...props}
    >
      <title>NEXUS Research Laboratory Wordmark</title>
      
      <defs>
        <linearGradient id="wordmarkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={c.primary} />
          <stop offset="100%" stopColor={c.secondary} />
        </linearGradient>
      </defs>

      {/* Icon */}
      <g transform="translate(8, 8)">
        <polygon
          points="20,2.7 36.6,11.3 36.6,34.7 20,43.3 3.4,34.7 3.4,11.3"
          fill="none"
          stroke="url(#wordmarkGradient)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="23" r="5" fill="url(#wordmarkGradient)" />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i * Math.PI) / 3 - Math.PI / 2;
          const radius = 14;
          const x = 20 + radius * Math.cos(angle);
          const y = 23 + radius * Math.sin(angle);
          return (
            <g key={i}>
              <line x1={20} y1={23} x2={x} y2={y} stroke="url(#wordmarkGradient)" strokeWidth="0.8" opacity="0.6" />
              <circle cx={x} cy={y} r="3" fill="url(#wordmarkGradient)" />
            </g>
          );
        })}
      </g>

      {/* Text */}
      <text
        x="52"
        y="36"
        fontFamily="Georgia, serif"
        fontSize="28"
        fontWeight="500"
        letterSpacing="4"
        fill="url(#wordmarkGradient)"
      >
        NEXUS
      </text>
      <text
        x="52"
        y="48"
        fontFamily="system-ui, sans-serif"
        fontSize="9"
        fontWeight="400"
        letterSpacing="6"
        fill={c.secondary}
        opacity="0.7"
      >
        RESEARCH LABORATORY
      </text>
    </svg>
  );
}

export function LogoIcon({
  variant = "default",
  size = 32,
  className = "",
  ariaLabel = "NEXUS Research Laboratory",
  ...props
}: Omit<LogoProps, "size"> & { size?: number }) {
  return (
    <Logo
      variant={variant}
      size={size}
      className={className}
      ariaLabel={ariaLabel}
      {...props}
    />
  );
}