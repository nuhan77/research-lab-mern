
import { useId, type SVGProps } from "react";

export interface HeroIllustrationProps extends SVGProps<SVGSVGElement> {
  animated?: boolean;
  ariaLabel?: string;
}

export function HeroIllustration({
  animated = true,
  className = "",
  ariaLabel = "NEXUS Research Laboratory - An interdisciplinary research environment connecting robotics, embedded systems, intelligent sensing, artificial intelligence, and renewable energy",
  ...props
}: HeroIllustrationProps) {
  const uid = useId().replace(/:/g, "");

  const uid = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 800 600"
      className={`research-hero ${animated ? "animated" : ""} ${className}`}
      role="img"
      aria-label={ariaLabel}
      {...props}
    >
      <title>
        NEXUS Research Laboratory - Interdisciplinary Research
      </title>

      <desc>
        A technical illustration of a modern research laboratory.
        Four research environments surround a central AI research
        hub: intelligent robotics, embedded systems, intelligent
        sensing, and power electronics and renewable energy.
      </desc>

      <defs>
        {/* =====================================================
            COLOR SYSTEM
        ===================================================== */}

        <linearGradient
          id={`${uid}-background`}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="var(--bg-primary, #f8fafc)"
          />
          <stop
            offset="100%"
            stopColor="var(--bg-secondary, #eef3f6)"
          />
        </linearGradient>

        <linearGradient
          id={`${uid}-teal`}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="var(--color-teal-400, #2dd4bf)"
          />
          <stop
            offset="100%"
            stopColor="var(--color-teal-700, #0f766e)"
          />
        </linearGradient>

        <linearGradient
          id={`${uid}-blue`}
          x1="0"
          y1="0"
            x2="1"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="var(--color-blue-400, #60a5fa)"
          />
          <stop
            offset="100%"
            stopColor="var(--color-blue-700, #1d4ed8)"
          />
        </linearGradient>

        <linearGradient
          id={`${uid}-purple`}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="var(--color-purple-400, #c084fc)"
          />
          <stop
            offset="100%"
            stopColor="var(--color-purple-700, #7e22ce)"
          />
        </linearGradient>

        <linearGradient
          id={`${uid}-amber`}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="var(--color-gold-400, #fbbf24)"
          />
          <stop
            offset="100%"
            stopColor="var(--color-gold-500, #d97706)"
          />
        </linearGradient>

        <linearGradient
          id={`${uid}-panel`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="var(--bg-secondary, #ffffff)"
            stopOpacity="0.85"
          />
          <stop
            offset="100%"
            stopColor="var(--bg-primary, #f1f5f9)"
            stopOpacity="0.5"
          />
        </linearGradient>

        {/* =====================================================
            PATTERNS
        ===================================================== */}

        <pattern
          id={`${uid}-grid`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="var(--border-primary, #94a3b8)"
            strokeWidth="0.6"
            opacity="0.22"
          />
        </pattern>

        <pattern
          id={`${uid}-fine-grid`}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="3"
            cy="3"
            r="0.6"
            fill="var(--color-teal-600, #0d9488)"
            opacity="0.2"
          />
        </pattern>

        {/* =====================================================
            FILTERS AND MARKERS
        ===================================================== */}

        <filter
          id={`${uid}-shadow`}
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
        >
          <feGaussianBlur
            in="SourceAlpha"
            stdDeviation="4"
          />
          <feOffset dy="3" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.10" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <marker
          id={`${uid}-arrow`}
          markerWidth="7"
          markerHeight="7"
          refX="5"
          refY="3"
          orient="auto"
        >
          <path
            d="M0,0 L6,3 L0,6"
            fill="none"
            stroke="var(--color-teal-600, #0d9488)"
            strokeWidth="1"
          />
        </marker>

        {/* =====================================================
            ANIMATION SYSTEM
        ===================================================== */}

        <style>
          {`
            @keyframes signalFlow {
              from {
                stroke-dashoffset: 0;
              }
              to {
                stroke-dashoffset: -32;
              }
            }

            @keyframes gentlePulse {
              0%, 100% {
                opacity: 0.4;
                transform: scale(0.96);
              }
              50% {
                opacity: 0.95;
                transform: scale(1);
              }
            }

            @keyframes nodePulse {
              0%, 100% {
                opacity: 0.45;
              }
              50% {
                opacity: 1;
              }
            }

            @keyframes revealPanel {
              from {
                opacity: 0;
                transform: translateY(9px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }

            @keyframes scan {
              0% {
                transform: translateY(0);
                opacity: 0;
              }
              15% {
                opacity: 0.55;
              }
              85% {
                opacity: 0.35;
              }
              100% {
                transform: translateY(48px);
                opacity: 0;
              }
            }

            @keyframes orbit {
              from {
                transform: rotate(0deg);
              }
              to {
                transform: rotate(360deg);
              }
            }

            .research-hero.animated .signal-flow {
              animation: signalFlow 4s linear infinite;
            }

            .research-hero.animated .node-pulse {
              animation: nodePulse 2.8s ease-in-out infinite;
            }

            .research-hero.animated .hub-pulse {
              animation: gentlePulse 4s ease-in-out infinite;
              transform-box: fill-box;
              transform-origin: center;
            }

            .research-hero.animated .reveal-panel {
              animation: revealPanel 0.9s ease-out both;
            }

            .research-hero.animated .scan-line {
              animation: scan 4s ease-in-out infinite;
            }

            .research-hero.animated .orbit {
              animation: orbit 28s linear infinite;
              transform-box: fill-box;
              transform-origin: center;
            }

            @media (prefers-reduced-motion: reduce) {
              .research-hero *,
              .research-hero.animated * {
                animation: none !important;
              }
            }
          `}
        </style>
      </defs>

      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <rect
        width="800"
        height="600"
        fill={`url(#${uid}-background)`}
      />

      <rect
        width="800"
        height="600"
        fill={`url(#${uid}-grid)`}
      />

      <rect
        width="800"
        height="600"
        fill={`url(#${uid}-fine-grid)`}
        opacity="0.25"
      />

      {/* Technical frame */}

      <rect
        x="16"
        y="16"
        width="768"
        height="568"
        rx="12"
        fill="none"
        stroke="var(--border-primary, #94a3b8)"
        strokeWidth="1"
        opacity="0.3"
      />

      {/* Measurement markers */}

      {[80, 200, 320, 440, 560, 680].map((x) => (
        <g key={x} opacity="0.4">
          <line
            x1={x}
            y1="16"
            x2={x}
            y2="23"
            stroke="var(--text-tertiary, #64748b)"
            strokeWidth="1"
          />
          <line
            x1={x}
            y1="577"
            x2={x}
            y2="584"
            stroke="var(--text-tertiary, #64748b)"
            strokeWidth="1"
          />
        </g>
      ))}

      {/* Header metadata */}

      <g opacity="0.65">
        <text
          x="32"
          y="32"
          fontSize="8"
          letterSpacing="1.6"
          fontWeight="600"
          fill="var(--text-secondary, #64748b)"
        >
          NEXUS / RESEARCH SYSTEMS
        </text>

        <text
          x="768"
          y="32"
          fontSize="8"
          letterSpacing="1.4"
          textAnchor="end"
          fill="var(--text-secondary, #64748b)"
        >
          INTERDISCIPLINARY LAB
        </text>
      </g>

      {/* =====================================================
          CONNECTION ROUTES
          Connect individual research domains to central hub.
      ===================================================== */}

      <g
        fill="none"
        stroke="var(--color-teal-600, #0d9488)"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
      >
        {/* Robotics to AI */}

        <path
          d="M 315 196 C 345 208 350 248 374 269"
          strokeDasharray="5 6"
          className="signal-flow"
        />

        {/* Embedded to AI */}

        <path
          d="M 485 196 C 455 210 450 248 426 269"
          strokeDasharray="5 6"
          className="signal-flow"
          style={{ animationDelay: "0.8s" }}
        />

        {/* Sensing to AI */}

        <path
          d="M 315 405 C 345 390 352 351 374 330"
          strokeDasharray="5 6"
          className="signal-flow"
          style={{ animationDelay: "1.6s" }}
        />

        {/* Energy to AI */}

        <path
          d="M 485 405 C 455 390 448 351 426 330"
          strokeDasharray="5 6"
          className="signal-flow"
          style={{ animationDelay: "2.4s" }}
        />
      </g>

      {/* Connection endpoints */}

      {[
        [315, 196],
        [485, 196],
        [315, 405],
        [485, 405],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="3"
          fill={`url(#${uid}-teal)`}
          className="node-pulse"
          style={{ animationDelay: `${i * 0.5}s` }}
        />
      ))}

      {/* =====================================================
          RESEARCH DOMAIN 1
          INTELLIGENT ROBOTICS
      ===================================================== */}

      <g className="reveal-panel" style={{ animationDelay: "0.1s" }}>
        {/* Panel */}

        <rect
          x="38"
          y="48"
          width="277"
          height="180"
          rx="8"
          fill={`url(#${uid}-panel)`}
          stroke="var(--border-primary, #94a3b8)"
          strokeWidth="1"
          filter={`url(#${uid}-shadow)`}
        />

        {/* Panel header */}

        <rect
          x="38"
          y="48"
          width="277"
          height="29"
          rx="8"
          fill="var(--bg-secondary, #e2e8f0)"
          opacity="0.65"
        />

        <path
          d="M38 77 H315"
          stroke="var(--border-primary, #94a3b8)"
          opacity="0.5"
        />

        <circle cx="55" cy="62" r="3" fill={`url(#${uid}-teal)`} />

        <text
          x="67"
          y="65"
          fontSize="9"
          fontWeight="700"
          letterSpacing="1.2"
          fill="var(--text-primary, #1e293b)"
        >
          01 / ROBOTICS
        </text>

        <text
          x="299"
          y="65"
          fontSize="7"
          textAnchor="end"
          fill="var(--text-tertiary, #64748b)"
        >
          AUTONOMOUS SYSTEMS
        </text>

        {/* Robotic workcell ground plane */}

        <path
          d="M65 192 L184 192 L229 169 L111 169 Z"
          fill="var(--color-teal-600, #0d9488)"
          opacity="0.08"
          stroke="var(--color-teal-600, #0d9488)"
          strokeWidth="0.8"
          strokeDasharray="3 4"
        />

        {/* Robot arm base */}

        <g>
          <rect
            x="99"
            y="164"
            width="44"
            height="11"
            rx="2"
            fill={`url(#${uid}-teal)`}
          />

          <rect
            x="108"
            y="151"
            width="26"
            height="14"
            rx="3"
            fill="var(--color-teal-700, #0f766e)"
          />

          {/* First arm segment */}

          <path
            d="M121 153 L136 119"
            stroke="var(--color-teal-700, #0f766e)"
            strokeWidth="12"
            strokeLinecap="round"
          />

          <path
            d="M121 153 L136 119"
            stroke={`url(#${uid}-teal)`}
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* First joint */}

          <circle
            cx="121"
            cy="153"
            r="8"
            fill="var(--bg-primary, #ffffff)"
            stroke="var(--color-teal-600, #0d9488)"
            strokeWidth="3"
          />

          <circle
            cx="121"
            cy="153"
            r="2.5"
            fill="var(--color-teal-600, #0d9488)"
          />

          {/* Second arm segment */}

          <path
            d="M136 119 L176 108"
            stroke="var(--color-teal-700, #0f766e)"
            strokeWidth="10"
            strokeLinecap="round"
          />

          <path
            d="M136 119 L176 108"
            stroke={`url(#${uid}-teal)`}
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Second joint */}

          <circle
            cx="136"
            cy="119"
            r="7"
            fill="var(--bg-primary, #ffffff)"
            stroke="var(--color-teal-600, #0d9488)"
            strokeWidth="3"
          />

          <circle
            cx="176"
            cy="108"
            r="6"
            fill="var(--bg-primary, #ffffff)"
            stroke="var(--color-teal-600, #0d9488)"
            strokeWidth="2.5"
          />

          {/* End effector */}

          <path
            d="M176 108 L190 104"
            stroke="var(--color-teal-700, #0f766e)"
            strokeWidth="4"
            strokeLinecap="round"
          />

          <path
            d="M190 104 L198 96 M190 104 L201 110"
            stroke="var(--color-teal-700, #0f766e)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          <circle
            cx="190"
            cy="104"
            r="3"
            fill={`url(#${uid}-amber)`}
          />
        </g>

        {/* Motion trajectory */}

        <path
          d="M91 140 Q120 82 180 90 Q205 91 211 111"
          fill="none"
          stroke="var(--color-teal-600, #0d9488)"
          strokeWidth="1.2"
          strokeDasharray="4 5"
          opacity="0.6"
          className="signal-flow"
        />

        {/* Camera / vision sensor */}

        <g transform="translate(237 113)">
          <rect
            x="-16"
            y="-12"
            width="31"
            height="23"
            rx="4"
            fill="var(--bg-secondary, #e2e8f0)"
            stroke="var(--color-blue-500, #3b82f6)"
            strokeWidth="1.6"
          />

          <circle
            cx="0"
            cy="0"
            r="7"
            fill="none"
            stroke="var(--color-blue-500, #3b82f6)"
            strokeWidth="2"
          />

          <circle
            cx="0"
            cy="0"
            r="3"
            fill={`url(#${uid}-blue)`}
          />

          <path
            d="M-9 -12 L-6 -17 L6 -17 L9 -12"
            fill="none"
            stroke="var(--color-blue-500, #3b82f6)"
            strokeWidth="1.5"
          />
        </g>

        {/* Vision rays */}

        <path
          d="M237 128 L211 164 M237 128 L261 164"
          stroke="var(--color-blue-500, #3b82f6)"
          strokeWidth="0.8"
          strokeDasharray="3 4"
          opacity="0.5"
        />

        {/* Technical labels */}

        <text
          x="217"
          y="149"
          fontSize="7"
          fill="var(--text-tertiary, #64748b)"
        >
          MACHINE VISION
        </text>

        <text
          x="63"
          y="207"
          fontSize="7"
          letterSpacing="1"
          fill="var(--text-secondary, #64748b)"
        >
          MANIPULATION / MOTION CONTROL
        </text>

        <circle
          cx="290"
          cy="205"
          r="2.5"
          fill={`url(#${uid}-teal)`}
          className="node-pulse"
        />
      </g>

      {/* =====================================================
          RESEARCH DOMAIN 2
          EMBEDDED SYSTEMS AND IoT
      ===================================================== */}

      <g className="reveal-panel" style={{ animationDelay: "0.25s" }}>
        {/* Panel */}

        <rect
          x="485"
          y="48"
          width="277"
          height="180"
          rx="8"
          fill={`url(#${uid}-panel)`}
          stroke="var(--border-primary, #94a3b8)"
          strokeWidth="1"
          filter={`url(#${uid}-shadow)`}
        />

        <rect
          x="485"
          y="48"
          width="277"
          height="29"
          rx="8"
          fill="var(--bg-secondary, #e2e8f0)"
          opacity="0.65"
        />

        <path
          d="M485 77 H762"
          stroke="var(--border-primary, #94a3b8)"
          opacity="0.5"
        />

        <circle cx="502" cy="62" r="3" fill={`url(#${uid}-blue)`} />

        <text
          x="514"
          y="65"
          fontSize="9"
          fontWeight="700"
          letterSpacing="1.1"
          fill="var(--text-primary, #1e293b)"
        >
          02 / EMBEDDED SYSTEMS
        </text>

        <text
          x="746"
          y="65"
          fontSize="7"
          textAnchor="end"
          fill="var(--text-tertiary, #64748b)"
        >
          IoT / EDGE COMPUTING
        </text>

        {/* PCB substrate */}

        <rect
          x="516"
          y="91"
          width="210"
          height="105"
          rx="5"
          fill="var(--color-blue-600, #2563eb)"
          opacity="0.07"
          stroke="var(--color-blue-500, #3b82f6)"
          strokeWidth="0.8"
        />

        {/* PCB trace paths */}

        <g
          fill="none"
          stroke="var(--color-blue-500, #3b82f6)"
          strokeWidth="1.3"
          opacity="0.7"
        >
          <path d="M526 108 H554 V123 H577" />
          <path d="M526 139 H550 V150 H577" />
          <path d="M526 175 H563 V162 H577" />
          <path d="M665 116 H691 V105 H715" />
          <path d="M665 151 H695 V170 H715" />
          <path d="M665 181 H682 V188 H705" />
        </g>

        {/* Main processor */}

        <rect
          x="577"
          y="116"
          width="88"
          height="61"
          rx="5"
          fill="var(--bg-secondary, #e2e8f0)"
          stroke="var(--color-blue-500, #3b82f6)"
          strokeWidth="1.6"
        />

        {/* Processor pins */}

        {Array.from({ length: 6 }, (_, i) => (
          <g key={i}>
            <line
              x1={585 + i * 14}
              y1="109"
              x2={585 + i * 14}
              y2="116"
              stroke="var(--color-blue-500, #3b82f6)"
              strokeWidth="1.5"
            />
            <line
              x1={585 + i * 14}
              y1="177"
              x2={585 + i * 14}
              y2="184"
              stroke="var(--color-blue-500, #3b82f6)"
              strokeWidth="1.5"
            />
          </g>
        ))}

        {/* Microcontroller core */}

        <rect
          x="594"
          y="129"
          width="54"
          height="34"
          rx="3"
          fill={`url(#${uid}-blue)`}
          opacity="0.9"
        />

        <text
          x="621"
          y="143"
          textAnchor="middle"
          fontSize="8"
          fontWeight="700"
          fill="#ffffff"
        >
          MCU
        </text>

        <text
          x="621"
          y="154"
          textAnchor="middle"
          fontSize="6"
          fill="#ffffff"
        >
          EDGE AI
        </text>

        {/* Wireless connection module */}

        <g transform="translate(695 105)">
          <circle
            cx="0"
            cy="0"
            r="4"
            fill={`url(#${uid}-blue)`}
          />

          <path
            d="M-9 -8 Q0 -17 9 -8 M-15 -14 Q0 -29 15 -14"
            fill="none"
            stroke="var(--color-blue-500, #3b82f6)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          <circle
            cx="0"
            cy="0"
            r="13"
            fill="none"
            stroke="var(--color-blue-500, #3b82f6)"
            strokeDasharray="3 4"
            opacity="0.4"
            className="node-pulse"
          />
        </g>

        {/* External sensors */}

        {[
          [536, 108],
          [536, 139],
          [536, 175],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r="4"
              fill="var(--bg-primary, #ffffff)"
              stroke="var(--color-blue-500, #3b82f6)"
              strokeWidth="1.5"
            />

            <circle
              cx={x}
              cy={y}
              r="1.5"
              fill={`url(#${uid}-blue)`}
              className="node-pulse"
              style={{ animationDelay: `${i * 0.5}s` }}
            />
          </g>
        ))}

        {/* Data indicators */}

        <g opacity="0.8">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x={681 + i * 7}
              y="182"
              width="4"
              height={5 + (i % 3) * 5}
              rx="1"
              fill={`url(#${uid}-blue)`}
              className="node-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </g>

        <text
          x="502"
          y="215"
          fontSize="7"
          letterSpacing="1"
          fill="var(--text-secondary, #64748b)"
        >
          SENSOR NETWORK / REAL-TIME PROCESSING
        </text>
      </g>

      {/* =====================================================
          RESEARCH DOMAIN 3
          INTELLIGENT SENSING
      ===================================================== */}

      <g className="reveal-panel" style={{ animationDelay: "0.4s" }}>
        {/* Panel */}

        <rect
          x="38"
          y="372"
          width="277"
          height="180"
          rx="8"
          fill={`url(#${uid}-panel)`}
          stroke="var(--border-primary, #94a3b8)"
          strokeWidth="1"
          filter={`url(#${uid}-shadow)`}
        />

        <rect
          x="38"
          y="372"
          width="277"
          height="29"
          rx="8"
          fill="var(--bg-secondary, #e2e8f0)"
          opacity="0.65"
        />

        <path
          d="M38 401 H315"
          stroke="var(--border-primary, #94a3b8)"
          opacity="0.5"
        />

        <circle cx="55" cy="386" r="3" fill={`url(#${uid}-purple)`} />

        <text
          x="67"
          y="389"
          fontSize="9"
          fontWeight="700"
          letterSpacing="1.1"
          fill="var(--text-primary, #1e293b)"
        >
          03 / INTELLIGENT SENSING
        </text>

        <text
          x="299"
          y="389"
          fontSize="7"
          textAnchor="end"
          fill="var(--text-tertiary, #64748b)"
        >
          INSTRUMENTATION
        </text>

        {/* Optical sensor housing */}

        <g transform="translate(93 468)">
          <rect
            x="-31"
            y="-24"
            width="62"
            height="48"
            rx="5"
            fill="var(--bg-secondary, #e2e8f0)"
            stroke="var(--color-purple-500, #a855f7)"
            strokeWidth="1.6"
          />

          <rect
            x="-19"
            y="-14"
            width="38"
            height="28"
            rx="3"
            fill="var(--bg-primary, #ffffff)"
            stroke="var(--color-purple-500, #a855f7)"
            strokeWidth="1"
          />

          <circle
            cx="0"
            cy="0"
            r="9"
            fill="none"
            stroke={`url(#${uid}-purple)`}
            strokeWidth="2.5"
          />

          <circle
            cx="0"
            cy="0"
            r="3.5"
            fill={`url(#${uid}-amber)`}
          />

          {/* Optical emission */}

          <path
            d="M32 -8 L70 -25 L70 25 L32 8"
            fill="var(--color-purple-500, #a855f7)"
            opacity="0.09"
          />

          <path
            d="M31 0 H90"
            stroke="var(--color-purple-500, #a855f7)"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            className="signal-flow"
          />
        </g>

        {/* Measurement display */}

        <g transform="translate(198 427)">
          <rect
            x="0"
            y="0"
            width="91"
            height="70"
            rx="5"
            fill="var(--bg-primary, #ffffff)"
            stroke="var(--border-primary, #94a3b8)"
            strokeWidth="1"
          />

          <text
            x="8"
            y="13"
            fontSize="6.5"
            fontWeight="700"
            letterSpacing="0.8"
            fill="var(--text-secondary, #64748b)"
          >
            SENSOR OUTPUT
          </text>

          <path
            d="M8 25 H83 M8 39 H83 M8 53 H83"
            stroke="var(--border-primary, #94a3b8)"
            strokeWidth="0.5"
            strokeDasharray="2 4"
            opacity="0.6"
          />

          <path
            d="M8 43 L17 43 L21 28 L27 57 L34 34 L40 43 L48 43 L53 30 L59 51 L65 37 L71 43 L83 43"
            fill="none"
            stroke={`url(#${uid}-purple)`}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle
            cx="53"
            cy="30"
            r="2.5"
            fill={`url(#${uid}-amber)`}
            className="node-pulse"
          />
        </g>

        {/* Distributed sensing fiber */}

        <path
          d="M60 516 C110 497 156 532 202 514 S260 520 289 512"
          stroke={`url(#${uid}-purple)`}
          strokeWidth="2.2"
          fill="none"
        />

        {[60, 90, 120, 150, 180, 210, 240, 270, 289].map((x, i) => {
          const y = [516, 508, 511, 521, 523, 514, 515, 519, 512][i];

          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="2.5"
              fill={`url(#${uid}-purple)`}
              className="node-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          );
        })}

        <text
          x="54"
          y="540"
          fontSize="7"
          letterSpacing="0.9"
          fill="var(--text-secondary, #64748b)"
        >
          OPTICAL / MEMS / SIGNAL ANALYSIS
        </text>
      </g>

      {/* =====================================================
          RESEARCH DOMAIN 4
          POWER ELECTRONICS AND RENEWABLE ENERGY
      ===================================================== */}

      <g className="reveal-panel" style={{ animationDelay: "0.55s" }}>
        {/* Panel */}

        <rect
          x="485"
          y="372"
          width="277"
          height="180"
          rx="8"
          fill={`url(#${uid}-panel)`}
          stroke="var(--border-primary, #94a3b8)"
          strokeWidth="1"
          filter={`url(#${uid}-shadow)`}
        />

        <rect
          x="485"
          y="372"
          width="277"
          height="29"
          rx="8"
          fill="var(--bg-secondary, #e2e8f0)"
          opacity="0.65"
        />

        <path
          d="M485 401 H762"
          stroke="var(--border-primary, #94a3b8)"
          opacity="0.5"
        />

        <circle cx="502" cy="386" r="3" fill={`url(#${uid}-amber)`} />

        <text
          x="514"
          y="389"
          fontSize="9"
          fontWeight="700"
          letterSpacing="1"
          fill="var(--text-primary, #1e293b)"
        >
          04 / POWER & ENERGY
        </text>

        <text
          x="746"
          y="389"
          fontSize="7"
          textAnchor="end"
          fill="var(--text-tertiary, #64748b)"
        >
          POWER ELECTRONICS
        </text>

        {/* Solar panel */}

        <g transform="translate(520 427)">
          <path
            d="M0 0 L82 0 L72 48 L-10 48 Z"
            fill="var(--bg-secondary, #e2e8f0)"
            stroke="var(--color-gold-500, #d97706)"
            strokeWidth="1.5"
          />

          <path
            d="M6 5 L75 5 L67 43 L-3 43 Z"
            fill="var(--color-blue-700, #1d4ed8)"
            opacity="0.15"
          />

          {/* Solar cell lines */}

          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M${8 + i * 14} 5 L${1 + i * 13} 43`}
              stroke="var(--color-gold-500, #d97706)"
              strokeWidth="1"
              opacity="0.65"
            />
          ))}

          <path
            d="M0 17 L79 17 M-3 31 L76 31"
            stroke="var(--color-gold-500, #d97706)"
            strokeWidth="0.8"
            opacity="0.6"
          />

          <path
            d="M36 48 V63 M20 63 H54"
            stroke="var(--text-tertiary, #64748b)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        {/* Power converter */}

        <g transform="translate(644 455)">
          <rect
            x="-34"
            y="-25"
            width="68"
            height="50"
            rx="5"
            fill="var(--bg-secondary, #e2e8f0)"
            stroke="var(--color-gold-500, #d97706)"
            strokeWidth="1.6"
          />

          <text
            x="0"
            y="-6"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fill="var(--text-primary, #334155)"
          >
            DC / DC
          </text>

          <text
            x="0"
            y="8"
            textAnchor="middle"
            fontSize="7"
            fill="var(--text-secondary, #64748b)"
          >
            CONVERTER
          </text>

          <circle
            cx="0"
            cy="17"
            r="2"
            fill={`url(#${uid}-amber)`}
            className="node-pulse"
          />

          {/* Connection terminals */}

          <path
            d="M-34 0 H-46 M34 0 H46"
            stroke="var(--color-gold-500, #d97706)"
            strokeWidth="2"
          />

          <circle cx="-46" cy="0" r="2" fill={`url(#${uid}-amber)`} />
          <circle cx="46" cy="0" r="2" fill={`url(#${uid}-amber)`} />
        </g>

        {/* Battery storage */}

        <g transform="translate(720 455)">
          <rect
            x="-12"
            y="-23"
            width="24"
            height="44"
            rx="4"
            fill="var(--bg-secondary, #e2e8f0)"
            stroke="var(--color-gold-500, #d97706)"
            strokeWidth="1.5"
          />

          <path
            d="M-5 -28 H5"
            stroke="var(--color-gold-500, #d97706)"
            strokeWidth="3"
            strokeLinecap="round"
          />

          <rect
            x="-7"
            y="-16"
            width="14"
            height="9"
            rx="1"
            fill={`url(#${uid}-amber)`}
            opacity="0.8"
          />

          <rect
            x="-7"
            y="-3"
            width="14"
            height="9"
            rx="1"
            fill={`url(#${uid}-amber)`}
            opacity="0.6"
          />

          <rect
            x="-7"
            y="10"
            width="14"
            height="7"
            rx="1"
            fill={`url(#${uid}-amber)`}
            opacity="0.35"
          />
        </g>

        {/* Energy flow */}

        <path
          d="M599 478 H610"
          stroke="var(--color-gold-500, #d97706)"
          strokeWidth="1.5"
          strokeDasharray="3 3"
          className="signal-flow"
        />

        <path
          d="M690 455 H705"
          stroke="var(--color-gold-500, #d97706)"
          strokeWidth="1.5"
          strokeDasharray="3 3"
          className="signal-flow"
        />

        {/* Waveform */}

        <path
          d="M522 524 H537 L542 516 L548 532 L554 516 L560 524 H577 L583 516 L589 532 L595 516 L601 524 H618"
          fill="none"
          stroke={`url(#${uid}-amber)`}
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        <text
          x="640"
          y="529"
          fontSize="7"
          fill="var(--text-secondary, #64748b)"
        >
          ENERGY CONVERSION
        </text>
      </g>

      {/* =====================================================
          CENTRAL AI RESEARCH HUB
      ===================================================== */}

      <g filter={`url(#${uid}-shadow)`}>
        {/* Background disc */}

        <circle
          cx="400"
          cy="300"
          r="91"
          fill="var(--bg-primary, #f8fafc)"
          fillOpacity="0.92"
          stroke="var(--border-primary, #94a3b8)"
          strokeWidth="1"
        />

        {/* Outer technical ring */}

        <circle
          cx="400"
          cy="300"
          r="82"
          fill="none"
          stroke="var(--color-teal-600, #0d9488)"
          strokeWidth="1"
          strokeDasharray="3 6"
          opacity="0.65"
          className="orbit"
        />

        <circle
          cx="400"
          cy="300"
          r="72"
          fill="none"
          stroke="var(--border-primary, #94a3b8)"
          strokeWidth="0.8"
        />

        {/* Corner registration marks */}

        <g
          stroke="var(--color-teal-600, #0d9488)"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M337 265 L337 278 M337 265 L350 265" />
          <path d="M463 265 L463 278 M463 265 L450 265" />
          <path d="M337 335 L337 322 M337 335 L350 335" />
          <path d="M463 335 L463 322 M463 335 L450 335" />
        </g>

        {/* Inner AI visualization */}

        <circle
          cx="400"
          cy="292"
          r="30"
          fill="var(--color-teal-600, #0d9488)"
          opacity="0.07"
          className="hub-pulse"
        />

        {/* Neural network connections */}

        <g
          stroke="var(--color-teal-600, #0d9488)"
          strokeWidth="1"
          opacity="0.65"
          fill="none"
        >
          <path d="M376 281 L400 270 L424 281" />
          <path d="M376 281 L400 301 L424 281" />
          <path d="M376 281 L400 318 L424 307" />
          <path d="M400 270 L400 301 L400 318" />
          <path d="M424 281 L400 318" />
        </g>

        {/* Neural network nodes */}

        {[
          [376, 281],
          [400, 270],
          [424, 281],
          [400, 301],
          [400, 318],
          [424, 307],
        ].map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="3.5"
            fill={`url(#${uid}-teal)`}
            className="node-pulse"
            style={{ animationDelay: `${i * 0.35}s` }}
          />
        ))}

        {/* Central neural core */}

        <circle
          cx="400"
          cy="292"
          r="7"
          fill={`url(#${uid}-teal)`}
        />

        <circle
          cx="400"
          cy="292"
          r="2.5"
          fill="var(--bg-primary, #ffffff)"
        />

        {/* Labels */}

        <text
          x="400"
          y="354"
          fontSize="9"
          textAnchor="middle"
          fontWeight="700"
          letterSpacing="1.5"
          fill="var(--text-primary, #1e293b)"
        >
          AI & MACHINE LEARNING
        </text>

        <text
          x="400"
          y="368"
          fontSize="7"
          textAnchor="middle"
          letterSpacing="1.3"
          fill="var(--text-tertiary, #64748b)"
        >
          INTELLIGENT COMPUTATION
        </text>
      </g>

      {/* =====================================================
          CENTRAL DATA ACTIVITY INDICATORS
      ===================================================== */}

      <g>
        {[
          [400, 208],
          [492, 300],
          [400, 392],
          [308, 300],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r="3"
              fill={`url(#${uid}-teal)`}
              className="node-pulse"
              style={{ animationDelay: `${i * 0.6}s` }}
            />

            <circle
              cx={x}
              cy={y}
              r="7"
              fill="none"
              stroke="var(--color-teal-600, #0d9488)"
              strokeWidth="0.8"
              opacity="0.35"
              className="hub-pulse"
            />
          </g>
        ))}
      </g>

      {/* =====================================================
          SUBTLE PARTICLES AND TECHNICAL DETAILS
      ===================================================== */}

      <g opacity="0.35">
        {Array.from({ length: 20 }, (_, i) => {
          const x = 345 + ((i * 47) % 110);
          const y = 226 + ((i * 31) % 150);

          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i % 3 === 0 ? 1.6 : 0.9}
              fill="var(--color-teal-600, #0d9488)"
              className="node-pulse"
              style={{ animationDelay: `${i * 0.17}s` }}
            />
          );
        })}
      </g>

      {/* =====================================================
          FOOTER METADATA
      ===================================================== */}

      <g opacity="0.65">
        <text
          x="32"
          y="570"
          fontSize="7"
          letterSpacing="1.2"
          fill="var(--text-secondary, #64748b)"
        >
          RESEARCH / INNOVATION / ENGINEERING
        </text>

        <text
          x="768"
          y="570"
          fontSize="7"
          letterSpacing="1.2"
          textAnchor="end"
          fill="var(--text-secondary, #64748b)"
        >
          NEXUS LABORATORY
        </text>
      </g>
    </svg>
  );
}
