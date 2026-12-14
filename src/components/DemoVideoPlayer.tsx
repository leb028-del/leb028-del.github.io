"use client";

import React, { useEffect, useRef, useState } from "react";
import { Maximize2, Pause, Play, X } from "lucide-react";

interface DemoVideoPlayerProps {
  src: string;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

/** Manual-start demo video player with a large centered Play button and bottom timeline scrubber. */
export default function DemoVideoPlayer({ src }: DemoVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (!isExpanded) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsExpanded(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isExpanded]);

  const openExpanded = () => {
    const inlineTime = videoRef.current?.currentTime ?? currentTime;
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
    setCurrentTime(inlineTime);
    setIsExpanded(true);
  };

  const closeExpanded = () => {
    if (modalVideoRef.current && videoRef.current) {
      const t = modalVideoRef.current.currentTime;
      videoRef.current.currentTime = t;
      setCurrentTime(t);
    }
    setIsExpanded(false);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(e.target.value);
    setCurrentTime(nextTime);
    if (videoRef.current) {
      videoRef.current.currentTime = nextTime;
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[#272730] bg-[#0D0D10]">
      <div className="relative aspect-video w-full bg-black">
        <video
          ref={videoRef}
          src={src}
          muted
          playsInline
          preload="metadata"
          onLoadedMetadata={() => {
            if (videoRef.current && Number.isFinite(videoRef.current.duration)) {
              setDuration(videoRef.current.duration);
            }
          }}
          onTimeUpdate={() => {
            if (videoRef.current) {
              setCurrentTime(videoRef.current.currentTime);
            }
          }}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onClick={togglePlay}
          className="h-full w-full cursor-pointer object-contain"
        />

        {!isPlaying && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label="Play demo video"
            className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/25 transition-colors hover:bg-black/35"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-amber-400/60 bg-amber-500 text-zinc-950 shadow-[0_0_30px_rgba(245,158,11,0.45)] transition-transform hover:scale-105 sm:h-20 sm:w-20">
              <Play className="h-7 w-7 translate-x-0.5 fill-current sm:h-8 sm:w-8" />
            </span>
          </button>
        )}
      </div>

      {/* Bottom Timeline Bar */}
      <div className="flex items-center gap-3 border-t border-[#272730] bg-[#131317] px-3.5 py-2.5">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause video" : "Play video"}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#2D2D38] bg-[#1C1C24] text-zinc-100 transition-colors hover:border-amber-400 hover:text-amber-300"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
          )}
        </button>

        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.05}
          value={currentTime}
          onChange={handleSeek}
          aria-label="Video timeline"
          className="h-1.5 flex-1 cursor-pointer accent-amber-500"
        />

        <span className="shrink-0 font-mono text-[11px] tabular-nums text-zinc-400">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>

        <button
          type="button"
          onClick={openExpanded}
          aria-label="Expand demo video"
          title="크게 보기"
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#2D2D38] bg-[#1C1C24] text-zinc-300 transition-colors hover:border-amber-400 hover:text-amber-300"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {isExpanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded demo video"
          onClick={closeExpanded}
        >
          <div
            className="relative w-full max-w-6xl overflow-hidden rounded-2xl border border-[#2D2D38] bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeExpanded}
              aria-label="Close expanded video"
              className="absolute top-3 right-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-black/70 text-zinc-200 transition-colors hover:border-amber-400 hover:text-amber-300"
            >
              <X className="h-4 w-4" />
            </button>
            <video
              ref={modalVideoRef}
              src={src}
              controls
              autoPlay
              muted
              playsInline
              onLoadedMetadata={() => {
                if (modalVideoRef.current && currentTime > 0) {
                  modalVideoRef.current.currentTime = currentTime;
                }
              }}
              className="aspect-video w-full bg-black object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
