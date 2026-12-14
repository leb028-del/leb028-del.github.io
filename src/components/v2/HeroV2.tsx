"use client";

import React, { useRef, useState } from "react";
import { Play } from "lucide-react";
import { SHOWREEL_VIDEO_SRC, showreelShots } from "@/data/works";
import { Locale } from "@/types/portfolio";

interface HeroV2Props {
  locale: Locale;
}

const TOTAL_DURATION = 83.29;

interface TimelineSegment {
  id: string;
  startSec: number;
  endSec: number;
  color: string;
  shotIndex?: number;
  fallbackLabel: string;
}

const TIMELINE_SEGMENTS: TimelineSegment[] = [
  {
    id: "intro",
    startSec: 0,
    endSec: 2,
    color: "#2B2640",
    fallbackLabel: "Intro",
  },
  {
    id: "shot-0",
    startSec: 2,
    endSec: 12,
    color: "#4D6B2A",
    shotIndex: 0,
    fallbackLabel: "3D Compositing",
  },
  {
    id: "shot-1",
    startSec: 12,
    endSec: 29,
    color: "#2E5C8A",
    shotIndex: 1,
    fallbackLabel: "2D Matte Painting",
  },
  {
    id: "shot-2",
    startSec: 29,
    endSec: 43,
    color: "#D97706",
    shotIndex: 2,
    fallbackLabel: "Lighting",
  },
  {
    id: "shot-3",
    startSec: 43,
    endSec: 60,
    color: "#1F6E6C",
    shotIndex: 3,
    fallbackLabel: "Keyer",
  },
  {
    id: "shot-4",
    startSec: 60,
    endSec: 74,
    color: "#4C4B8A",
    shotIndex: 4,
    fallbackLabel: "Rotoscope",
  },
  {
    id: "shot-5",
    startSec: 74,
    endSec: 80,
    color: "#8C4A3E",
    shotIndex: 5,
    fallbackLabel: "Removing",
  },
  {
    id: "outro",
    startSec: 80,
    endSec: TOTAL_DURATION,
    color: "#2B2640",
    fallbackLabel: "Outro",
  },
];

function extractMainTitle(fullTitle: string): string {
  const idx = fullTitle.indexOf("-");
  return idx === -1 ? fullTitle.trim() : fullTitle.slice(0, idx).trim();
}

export default function HeroV2({ locale }: HeroV2Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(TOTAL_DURATION);

  const handlePlayCenter = () => {
    setHasStarted(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleJumpToSegment = (startSec: number) => {
    setHasStarted(true);
    setCurrentTime(startSec);
    if (videoRef.current) {
      videoRef.current.currentTime = startSec;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (Number.isFinite(vid.duration) && vid.duration > 0) {
      setDuration(vid.duration);
    }
    setCurrentTime(vid.currentTime);
  };

  const playheadPercent = Math.min(
    100,
    Math.max(0, (currentTime / (duration || TOTAL_DURATION)) * 100)
  );

  return (
    <section
      id="showreel"
      className="border-b border-[#272730] bg-[#111114] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Large Centered Inline Showreel Player */}
        <div className="relative aspect-video w-full overflow-hidden rounded-t-2xl border border-[#2D2D38] bg-[#0D0D10] shadow-2xl">
          <video
            ref={videoRef}
            src={SHOWREEL_VIDEO_SRC}
            controls={hasStarted}
            playsInline
            preload="metadata"
            onPlay={() => setHasStarted(true)}
            onTimeUpdate={handleTimeUpdate}
            className="h-full w-full object-contain"
          />

          {/* Initial Minimal Play Button Overlay */}
          {!hasStarted && (
            <button
              type="button"
              onClick={handlePlayCenter}
              aria-label="Play Showreel"
              className="group absolute inset-0 flex cursor-pointer items-center justify-center bg-black/25 transition-colors hover:bg-black/15"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-500 text-zinc-950 shadow-[0_0_40px_rgba(245,158,11,0.45)] transition-transform group-hover:scale-110">
                <Play className="ml-1 h-8 w-8 fill-current" />
              </span>
            </button>
          )}
        </div>

        {/* Premiere Pro-Style Proportional Timeline Track (Exact Same Width as Video on Desktop, Scrollable on Mobile) */}
        <div className="relative mt-3 w-full overflow-x-auto rounded-xl border border-[#272730] bg-[#141418] p-1.5 shadow-lg">
          <div className="relative flex h-12 w-full min-w-[600px] items-stretch gap-0.5 sm:h-14 md:min-w-0">
            {TIMELINE_SEGMENTS.map((seg) => {
              const widthPercent =
                ((seg.endSec - seg.startSec) / TOTAL_DURATION) * 100;
              const isActive =
                hasStarted &&
                currentTime >= seg.startSec &&
                currentTime < seg.endSec;

              const label =
                seg.shotIndex !== undefined
                  ? extractMainTitle(showreelShots[seg.shotIndex].title[locale])
                  : seg.fallbackLabel;

              const isTiny = seg.shotIndex === undefined;

              return (
                <button
                  key={seg.id}
                  type="button"
                  onClick={() => handleJumpToSegment(seg.startSec)}
                  style={{
                    width: `${widthPercent}%`,
                    backgroundColor: seg.color,
                  }}
                  title={label}
                  className={`group relative flex h-full cursor-pointer items-center justify-center overflow-hidden rounded-[4px] px-1.5 text-center transition-all hover:brightness-115 ${
                    isActive
                      ? "ring-2 ring-white brightness-110"
                      : "opacity-95 hover:opacity-100"
                  }`}
                >
                  {/* Premiere Pro white corner trim markers */}
                  <span className="pointer-events-none absolute top-1 left-1 h-1.5 w-1.5 border-t border-l border-white/70" />
                  <span className="pointer-events-none absolute top-1 right-1 h-1.5 w-1.5 border-t border-r border-white/70" />

                  <span
                    className={`truncate font-sans font-semibold tracking-tight text-white drop-shadow-sm ${
                      isTiny ? "text-[10px] text-white/70" : "text-[11px] sm:text-xs"
                    }`}
                  >
                    {label}
                  </span>
                </button>
              );
            })}

            {/* Live Playhead Indicator */}
            <div
              className="pointer-events-none absolute top-0 bottom-0 z-10 w-0.5 bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]"
              style={{ left: `${playheadPercent}%` }}
            >
              <span className="absolute -top-1 -left-[5px] h-2.5 w-3 bg-amber-400 [clip-path:polygon(0_0,100%_0,50%_100%)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
