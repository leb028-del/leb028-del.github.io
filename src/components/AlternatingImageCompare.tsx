"use client";

import React, { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

interface AlternatingImageCompareProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  intervalMs?: number;
}

/** Automatically alternates between Before and After images like a GIF without requiring user interaction. */
export default function AlternatingImageCompare({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  intervalMs = 1400,
}: AlternatingImageCompareProps) {
  const [showAfter, setShowAfter] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setShowAfter((prev) => !prev);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPaused, intervalMs]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#272730] bg-[#0D0D10]">
      {/* Before Image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={beforeSrc}
        alt={beforeLabel}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
          showAfter ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* After Image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={afterSrc}
        alt={afterLabel}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
          showAfter ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Active State Badge */}
      <div
        className={`pointer-events-none absolute top-3 left-3 rounded px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wide backdrop-blur-sm transition-colors ${
          showAfter
            ? "bg-amber-500/90 text-zinc-950"
            : "bg-black/75 text-zinc-200"
        }`}
      >
        {showAfter ? afterLabel : beforeLabel}
      </div>

      {/* Optional Pause/Play Toggle */}
      <button
        type="button"
        onClick={() => setIsPaused((prev) => !prev)}
        aria-label={isPaused ? "Resume alternation" : "Pause alternation"}
        className="absolute bottom-2.5 left-2.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/65 text-zinc-100 backdrop-blur-sm transition hover:bg-black/85"
      >
        {isPaused ? (
          <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
        ) : (
          <Pause className="h-3.5 w-3.5" />
        )}
      </button>
    </div>
  );
}
