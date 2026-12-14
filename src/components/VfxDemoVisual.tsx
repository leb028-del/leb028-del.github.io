import React from "react";

interface VfxDemoVisualProps {
  theme: "neon-keying" | "wire-cleanup" | "mech-cg" | "city-extension";
  variant: "before" | "after" | "plate" | "key" | "cg" | "final";
}

export default function VfxDemoVisual({ theme, variant }: VfxDemoVisualProps) {
  const isBefore = variant === "before" || variant === "plate";
  const isKey = variant === "key";
  const isCg = variant === "cg";

  if (theme === "neon-keying") {
    return (
      <svg
        viewBox="0 0 800 450"
        className="h-full w-full select-none object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="neonBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#090d1e" />
            <stop offset="50%" stopColor="#1c1033" />
            <stop offset="100%" stopColor="#071e26" />
          </linearGradient>
          <radialGradient id="magentaGlow" cx="25%" cy="40%" r="45%">
            <stop offset="0%" stopColor="#ec4899" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="cyanGlow" cx="80%" cy="35%" r="45%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </radialGradient>
        </defs>

        {isBefore ? (
          <>
            {/* Green screen plate */}
            <rect width="800" height="450" fill="#188c38" />
            {/* Tracking markers */}
            {[
              [140, 100],
              [660, 100],
              [140, 340],
              [660, 340],
            ].map(([x, y], idx) => (
              <g key={idx} transform={`translate(${x},${y})`} opacity="0.65">
                <line x1="-10" y1="0" x2="10" y2="0" stroke="#0d3d1b" strokeWidth="3" />
                <line x1="0" y1="-10" x2="0" y2="10" stroke="#0d3d1b" strokeWidth="3" />
              </g>
            ))}
            {/* Subject silhouette with green spill */}
            <circle cx="400" cy="175" r="56" fill="#2a332b" stroke="#4ade80" strokeWidth="4" />
            <path d="M295 450 C305 290, 495 290, 505 450 Z" fill="#202922" stroke="#4ade80" strokeWidth="4" />
            <text x="24" y="425" fill="#bbf7d0" fontSize="14" fontFamily="monospace" opacity="0.8">
              RAW PLATE // GREEN SCREEN + SPILL
            </text>
          </>
        ) : isKey ? (
          <>
            {/* Alpha matte view */}
            <rect width="800" height="450" fill="#050507" />
            <circle cx="400" cy="175" r="56" fill="#ffffff" />
            <path d="M295 450 C305 290, 495 290, 505 450 Z" fill="#ffffff" />
            <circle cx="400" cy="175" r="61" fill="none" stroke="#9ca3af" strokeWidth="2" strokeDasharray="4 4" />
            <text x="24" y="425" fill="#9ca3af" fontSize="14" fontFamily="monospace">
              ALPHA CHANNEL // IBK EDGE + KEYLIGHT CORE
            </text>
          </>
        ) : (
          <>
            {/* Neon alley final/cg */}
            <rect width="800" height="450" fill="url(#neonBg)" />
            <rect width="800" height="450" fill="url(#magentaGlow)" />
            <rect width="800" height="450" fill="url(#cyanGlow)" />
            {/* Cyber alley perspective lines */}
            <rect x="70" y="60" width="90" height="280" fill="#111827" stroke="#ec4899" strokeWidth="2" opacity="0.7" />
            <rect x="640" y="40" width="100" height="310" fill="#0f172a" stroke="#06b6d4" strokeWidth="2" opacity="0.7" />
            <line x1="0" y1="380" x2="800" y2="380" stroke="#38bdf8" strokeWidth="1" opacity="0.4" />
            {/* Subject integrated with rim light */}
            <circle cx="400" cy="175" r="56" fill="#18181f" stroke={isCg ? "#22d3ee" : "#f472b6"} strokeWidth="3" />
            <path d="M295 450 C305 290, 495 290, 505 450 Z" fill="#14141b" stroke="#22d3ee" strokeWidth="2.5" />
            {!isCg && (
              <rect width="800" height="450" fill="url(#cyanGlow)" opacity="0.25" />
            )}
          </>
        )}
      </svg>
    );
  }

  if (theme === "wire-cleanup") {
    return (
      <svg
        viewBox="0 0 800 450"
        className="h-full w-full select-none object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="65%" stopColor="#475569" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#skyGrad)" />
        {/* Rooftop concrete wall */}
        <rect x="0" y="250" width="800" height="200" fill="#27272a" />
        <line x1="0" y1="250" x2="800" y2="250" stroke="#52525b" strokeWidth="3" />
        {/* Stunt actor silhouette */}
        <circle cx="420" cy="180" r="32" fill="#09090b" />
        <path d="M380 340 L405 215 L440 215 L465 340 Z" fill="#09090b" />

        {isBefore && (
          <>
            {/* Stunt wires & rig */}
            <line x1="415" y1="0" x2="415" y2="215" stroke="#e4e4e7" strokeWidth="3" />
            <line x1="428" y1="0" x2="428" y2="215" stroke="#d4d4d8" strokeWidth="2" />
            <rect x="398" y="245" width="48" height="24" rx="4" fill="#ef4444" opacity="0.75" />
            <text x="24" y="425" fill="#fca5a5" fontSize="14" fontFamily="monospace">
              RAW PLATE // STUNT WIRES & HARNESS VISIBLE
            </text>
          </>
        )}

        {isKey && (
          <>
            <rect x="405" y="0" width="32" height="270" fill="#ef4444" opacity="0.45" />
            <text x="24" y="425" fill="#fca5a5" fontSize="14" fontFamily="monospace">
              ROTO REPAIR MATTE // NUKE PLANAR TRACK
            </text>
          </>
        )}

        {!isBefore && !isKey && (
          <text x="24" y="425" fill="#86efac" fontSize="14" fontFamily="monospace">
            CLEAN PLATE // WIRE REMOVED + REGRAINED
          </text>
        )}
      </svg>
    );
  }

  if (theme === "mech-cg") {
    return (
      <svg
        viewBox="0 0 800 450"
        className="h-full w-full select-none object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="800" height="450" fill="#141418" />
        {/* Warehouse floor & beams */}
        <polygon points="0,330 800,330 800,450 0,450" fill="#1f1f26" />
        <line x1="120" y1="0" x2="120" y2="330" stroke="#272730" strokeWidth="18" />
        <line x1="680" y1="0" x2="680" y2="330" stroke="#272730" strokeWidth="18" />

        {!isBefore && (
          <>
            {/* Contact shadow */}
            <ellipse cx="400" cy="360" rx="115" ry="22" fill="#000000" opacity={isKey ? 0.2 : 0.75} />
            {/* CG Mech silhouette */}
            <rect
              x="335"
              y="120"
              width="130"
              height="150"
              rx="14"
              fill={isKey ? "#38bdf8" : "#2e3440"}
              stroke="#60a5fa"
              strokeWidth="2"
              opacity={isKey ? 0.6 : 1}
            />
            <rect x="355" y="270" width="32" height="85" fill="#1e293b" stroke="#475569" strokeWidth="2" />
            <rect x="413" y="270" width="32" height="85" fill="#1e293b" stroke="#475569" strokeWidth="2" />
            {/* Glowing visor */}
            <rect x="365" y="148" width="70" height="14" rx="4" fill="#f59e0b" />
          </>
        )}
      </svg>
    );
  }

  // city-extension
  return (
    <svg
      viewBox="0 0 800 450"
      className="h-full w-full select-none object-cover"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="55%" stopColor="#7c2d12" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>
      <rect width="800" height="450" fill={isBefore ? "#64748b" : "url(#duskSky)"} />
      {/* Extended mega-structure in background */}
      {!isBefore && (
        <g opacity={isKey ? 0.5 : 0.92}>
          <polygon points="340,350 375,65 425,65 460,350" fill="#1e1b2e" stroke="#f59e0b" strokeWidth="1.5" />
          <circle cx="400" cy="60" r="4" fill="#ef4444" />
        </g>
      )}
      {/* Foreground real buildings */}
      <rect x="40" y="210" width="140" height="240" fill="#09090b" />
      <rect x="200" y="260" width="120" height="190" fill="#111115" />
      <rect x="490" y="235" width="130" height="215" fill="#111115" />
      <rect x="640" y="190" width="140" height="260" fill="#09090b" />
    </svg>
  );
}
