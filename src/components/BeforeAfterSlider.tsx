"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { MoveHorizontal, Pause, Play } from "lucide-react";
import VfxDemoVisual from "./VfxDemoVisual";

interface BeforeAfterSliderProps {
  beforeLabel: string;
  afterLabel: string;
  beforeSrc?: string;
  afterSrc?: string;
  mediaType: "image" | "video" | "demo";
  demoTheme: "neon-keying" | "wire-cleanup" | "mech-cg" | "city-extension";
  dragHint?: string;
  aspectClass?: string;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function BeforeAfterSlider({
  beforeLabel,
  afterLabel,
  beforeSrc,
  afterSrc,
  mediaType,
  demoTheme,
  dragHint,
  aspectClass = "aspect-video",
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const beforeVideoRef = useRef<HTMLVideoElement>(null);
  const afterVideoRef = useRef<HTMLVideoElement>(null);
  const isDraggingRef = useRef(false);
  const isSeekingRef = useRef(false);

  const isVideo = mediaType === "video" && Boolean(beforeSrc) && Boolean(afterSrc);
  const showTimeline = isVideo || mediaType === "demo";

  // Keep Before/After videos tightly frame-synced and bound to the shorter duration
  useEffect(() => {
    if (!isVideo) return;
    const beforeVid = beforeVideoRef.current;
    const afterVid = afterVideoRef.current;
    if (!beforeVid || !afterVid) return;

    let cancelled = false;
    let rafId = 0;
    let hasStarted = false;

    const getEffectiveDuration = () => {
      const bDur = Number.isFinite(beforeVid.duration) && beforeVid.duration > 0 ? beforeVid.duration : Infinity;
      const aDur = Number.isFinite(afterVid.duration) && afterVid.duration > 0 ? afterVid.duration : Infinity;
      const minDur = Math.min(bDur, aDur);
      return Number.isFinite(minDur) ? minDur : 0;
    };

    const tryStartBoth = () => {
      if (cancelled || hasStarted) return;
      if (beforeVid.readyState >= 3 && afterVid.readyState >= 3) {
        hasStarted = true;
        const dur = getEffectiveDuration();
        if (dur > 0) setDuration(dur);
        beforeVid.currentTime = 0;
        afterVid.currentTime = 0;
        beforeVid.playbackRate = 1;
        afterVid.playbackRate = 1;
        void Promise.all([
          beforeVid.play().catch(() => {}),
          afterVid.play().catch(() => {}),
        ]);
      }
    };

    const handleLoadedMetadata = () => {
      const dur = getEffectiveDuration();
      if (dur > 0) setDuration(dur);
      tryStartBoth();
    };

    const handlePlayState = () => {
      setIsPlaying(!afterVid.paused);
    };

    const syncLoop = () => {
      if (cancelled) return;
      const effDur = getEffectiveDuration();

      if (!isSeekingRef.current) {
        setCurrentTime(afterVid.currentTime);
      }

      if (!afterVid.paused) {
        // Loop both videos together at the shorter video's end
        if (effDur > 0 && afterVid.currentTime >= effDur - 0.04) {
          beforeVid.playbackRate = 1;
          beforeVid.currentTime = 0;
          afterVid.currentTime = 0;
          if (beforeVid.paused) void beforeVid.play().catch(() => {});
          if (afterVid.paused) void afterVid.play().catch(() => {});
        } else {
          if (beforeVid.paused) {
            beforeVid.currentTime = afterVid.currentTime;
            void beforeVid.play().catch(() => {});
          }
          const drift = afterVid.currentTime - beforeVid.currentTime;
          if (Math.abs(drift) > 0.12) {
            beforeVid.playbackRate = 1;
            beforeVid.currentTime = afterVid.currentTime;
          } else if (Math.abs(drift) > 0.015) {
            beforeVid.playbackRate = drift > 0 ? 1.06 : 0.94;
          } else if (beforeVid.playbackRate !== 1) {
            beforeVid.playbackRate = 1;
          }
        }
      } else if (!beforeVid.paused) {
        beforeVid.pause();
        beforeVid.playbackRate = 1;
      }

      rafId = requestAnimationFrame(syncLoop);
    };

    beforeVid.addEventListener("loadedmetadata", handleLoadedMetadata);
    afterVid.addEventListener("loadedmetadata", handleLoadedMetadata);
    beforeVid.addEventListener("canplay", tryStartBoth);
    afterVid.addEventListener("canplay", tryStartBoth);
    afterVid.addEventListener("play", handlePlayState);
    afterVid.addEventListener("pause", handlePlayState);

    handleLoadedMetadata();
    tryStartBoth();
    rafId = requestAnimationFrame(syncLoop);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      beforeVid.removeEventListener("loadedmetadata", handleLoadedMetadata);
      afterVid.removeEventListener("loadedmetadata", handleLoadedMetadata);
      beforeVid.removeEventListener("canplay", tryStartBoth);
      afterVid.removeEventListener("canplay", tryStartBoth);
      afterVid.removeEventListener("play", handlePlayState);
      afterVid.removeEventListener("pause", handlePlayState);
    };
  }, [isVideo, beforeSrc, afterSrc]);

  const togglePlayPause = () => {
    if (!isVideo) {
      setIsPlaying((prev) => !prev);
      return;
    }
    const beforeVid = beforeVideoRef.current;
    const afterVid = afterVideoRef.current;
    if (!beforeVid || !afterVid) return;

    if (afterVid.paused) {
      beforeVid.currentTime = afterVid.currentTime;
      afterVid.play().catch(() => {});
      beforeVid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      afterVid.pause();
      beforeVid.pause();
      setIsPlaying(false);
    }
  };

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = parseFloat(e.target.value);
    setCurrentTime(nextTime);
    if (!isVideo) return;
    const beforeVid = beforeVideoRef.current;
    const afterVid = afterVideoRef.current;
    if (afterVid) afterVid.currentTime = nextTime;
    if (beforeVid) beforeVid.currentTime = nextTime;
  };

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const renderLayer = (side: "before" | "after") => {
    const src = side === "before" ? beforeSrc : afterSrc;
    if (mediaType === "video" && src) {
      return (
        <video
          ref={side === "before" ? beforeVideoRef : afterVideoRef}
          src={src}
          muted
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        />
      );
    }
    if (mediaType === "image" && src) {
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={side === "before" ? beforeLabel : afterLabel}
          draggable={false}
          className="pointer-events-none h-full w-full select-none object-cover"
        />
      );
    }
    return <VfxDemoVisual theme={demoTheme} variant={side} />;
  };

  return (
    <div className="flex flex-col gap-2">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="slider"
        aria-label="Before and After comparison slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPosition((p) => Math.max(0, p - 4));
          if (e.key === "ArrowRight") setPosition((p) => Math.min(100, p + 4));
        }}
        className={`group relative w-full ${aspectClass} cursor-ew-resize select-none overflow-hidden rounded-xl border border-[#272730] bg-[#0D0D10] touch-none focus:outline-none focus:ring-2 focus:ring-amber-500/60`}
      >
        {/* After (Full background) */}
        <div className="absolute inset-0">{renderLayer("after")}</div>

        {/* Before (Clipped overlay) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          {renderLayer("before")}
        </div>

        {/* Top Labels */}
        <div className="pointer-events-none absolute top-3 left-3 rounded bg-black/70 px-2 py-0.5 font-mono text-[11px] font-medium tracking-wide text-zinc-200 backdrop-blur-sm">
          {beforeLabel}
        </div>
        <div className="pointer-events-none absolute top-3 right-3 rounded bg-amber-500/90 px-2 py-0.5 font-mono text-[11px] font-semibold tracking-wide text-zinc-950 backdrop-blur-sm">
          {afterLabel}
        </div>

        {/* Optional Drag Hint */}
        {dragHint && (
          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300 opacity-80 transition-opacity group-hover:opacity-100 backdrop-blur-sm">
            {dragHint}
          </div>
        )}

        {/* Divider Line & Handle */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.8)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-amber-400 bg-[#141418] text-amber-400 shadow-lg transition-transform group-hover:scale-110">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Synced Video Timeline Scrubber */}
      {showTimeline && (
        <div className="flex items-center gap-3 rounded-xl border border-[#272730] bg-[#141418] px-3 py-2">
          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPlaying ? "Pause comparison video" : "Play comparison video"}
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#2D2D38] bg-[#1C1C22] text-amber-400 transition-colors hover:border-amber-500/50 hover:bg-amber-500/10"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            )}
          </button>

          <input
            type="range"
            min={0}
            max={duration || 10}
            step={0.01}
            value={Math.min(currentTime, duration || 10)}
            onPointerDown={() => {
              isSeekingRef.current = true;
            }}
            onPointerUp={() => {
              isSeekingRef.current = false;
            }}
            onChange={handleSeekChange}
            aria-label="Comparison video timeline"
            className="h-1.5 flex-1 cursor-pointer appearance-none rounded-lg bg-[#272730] accent-amber-500"
          />

          <span className="min-w-[82px] text-right font-mono text-[11px] text-zinc-400">
            {formatTime(currentTime)} / {formatTime(duration || 10)}
          </span>
        </div>
      )}
    </div>
  );
}
