"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Play, X } from "lucide-react";
import { getDictionary } from "@/i18n/dictionaries";
import { SHOWREEL_VIDEO_SRC, showreelShots } from "@/data/works";
import { Locale } from "@/types/portfolio";
import VfxDemoVisual from "./VfxDemoVisual";

interface ShowreelModalProps {
  isOpen: boolean;
  onClose: () => void;
  locale: Locale;
}

const TOTAL_DURATION = 83.29;

function splitShotTitle(fullTitle: string): { main: string; sub: string | null } {
  const idx = fullTitle.indexOf("-");
  if (idx === -1) return { main: fullTitle.trim(), sub: null };
  return {
    main: fullTitle.slice(0, idx).trim(),
    sub: fullTitle.slice(idx + 1).trim(),
  };
}

export default function ShowreelModal({
  isOpen,
  onClose,
  locale,
}: ShowreelModalProps) {
  const dict = getDictionary(locale);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasVideoError, setHasVideoError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(TOTAL_DURATION);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleJumpToSegment = (startSec: number) => {
    setCurrentTime(startSec);
    if (videoRef.current && !hasVideoError) {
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={dict.showreelModal.title}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-y-auto rounded-2xl border border-[#2D2D38] bg-[#141418] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#272730] px-5 py-4">
          <div>
            <h2 className="text-xl font-semibold text-zinc-100 sm:text-[25px]">
              {dict.showreelModal.title}
            </h2>
            <p className="text-xs text-zinc-400">
              {dict.showreelModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={dict.showreelModal.close}
            className="cursor-pointer rounded-lg border border-[#272730] bg-[#1C1C22] p-2 text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Video Area (Full Modal Width) */}
        <div className="relative aspect-video w-full bg-black">
          {!hasVideoError ? (
            <video
              ref={videoRef}
              src={SHOWREEL_VIDEO_SRC}
              controls
              autoPlay
              playsInline
              onTimeUpdate={handleTimeUpdate}
              onError={() => setHasVideoError(true)}
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="relative h-full w-full">
              <VfxDemoVisual theme="mech-cg" variant="final" />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 p-6 text-center">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-amber-400/50 bg-amber-500/20 text-amber-400">
                  <Play className="h-6 w-6 fill-current" />
                </div>
                <p className="mt-2 max-w-md text-xs text-zinc-300">
                  {dict.showreelModal.videoPlaceholderNote}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* 3x2 Timeline Shot Buttons */}
        <div className="border-t border-[#272730] bg-[#141418] p-3 sm:p-4">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5">
            {showreelShots.map((shot, idx) => {
              const nextStart =
                idx < showreelShots.length - 1
                  ? showreelShots[idx + 1].seconds
                  : duration || TOTAL_DURATION;
              const isActive =
                currentTime >= shot.seconds && currentTime < nextStart;
              const { main, sub } = splitShotTitle(shot.title[locale]);

              return (
                <div
                  key={shot.slug}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleJumpToSegment(shot.seconds)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleJumpToSegment(shot.seconds);
                    }
                  }}
                  className={`flex cursor-pointer flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                    isActive
                      ? "border-amber-500/70 bg-amber-500/15"
                      : "border-[#272730] bg-[#18181D] hover:border-zinc-500 hover:bg-[#1F1F26]"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`truncate text-xs font-bold sm:text-sm ${
                        isActive ? "text-amber-300" : "text-zinc-100"
                      }`}
                    >
                      {main}
                    </span>
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold ${
                        isActive
                          ? "bg-amber-500/20 text-amber-300"
                          : "bg-[#121216] text-amber-400/90"
                      }`}
                    >
                      {shot.timecode}
                    </span>
                  </div>
                  <div className="mt-1.5 flex w-full items-center justify-between gap-2">
                    <span className="line-clamp-1 min-w-0 text-[11px] text-zinc-400 sm:text-xs">
                      {sub ?? ""}
                    </span>
                    <Link
                      href={`/${locale}/works/${shot.slug}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onClose();
                      }}
                      className="inline-flex shrink-0 items-center gap-0.5 rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300 transition-colors hover:border-amber-400 hover:bg-amber-500/25 sm:text-[11px]"
                    >
                      <span>
                        {locale === "ko"
                          ? "작업과정 바로보기"
                          : locale === "ja"
                            ? "制作過程"
                            : "Breakdown"}
                      </span>
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
