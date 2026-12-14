"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Layers, Play } from "lucide-react";
import { getDictionary } from "@/i18n/dictionaries";
import { Locale } from "@/types/portfolio";
import { renderHighlightedText } from "@/utils/highlightText";
import ShowreelModal from "./ShowreelModal";

interface HeroSectionProps {
  locale: Locale;
}

const TOOL_BADGES = [
  "NUKE",
  "Maya",
  "Photoshop",
  "Substance 3D Painter",
  "Premiere Pro",
] as const;

const TOOL_LOGO_SRC: Record<(typeof TOOL_BADGES)[number], string> = {
  NUKE: "/images/logos/nuke.png",
  Maya: "/images/logos/maya.png",
  Photoshop: "/images/logos/photoshop.png",
  "Substance 3D Painter": "/images/logos/substance.png",
  "Premiere Pro": "/images/logos/premiere.png",
};

function ToolLogo({ tool }: { tool: (typeof TOOL_BADGES)[number] }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={TOOL_LOGO_SRC[tool]}
      alt={tool}
      title={tool}
      className="h-8 w-8 shrink-0 object-contain sm:h-9 sm:w-9"
    />
  );
}

const HERO_WORK_STARTS = [0, 8, 18, 23, 33] as const;

function getWorkIdxFromTime(seconds: number): number {
  if (seconds < 8) return 0;
  if (seconds < 18) return 1;
  if (seconds < 23) return 2;
  if (seconds < 33) return 3;
  return 4;
}

export default function HeroSection({ locale }: HeroSectionProps) {
  const dict = getDictionary(locale);
  const [isShowreelOpen, setIsShowreelOpen] = useState(false);
  const [currentWorkIdx, setCurrentWorkIdx] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid) return;
    setCurrentWorkIdx(getWorkIdxFromTime(vid.currentTime));
  };

  const jumpToWorkIdx = (idx: number) => {
    const normalized =
      ((idx % HERO_WORK_STARTS.length) + HERO_WORK_STARTS.length) %
      HERO_WORK_STARTS.length;
    setCurrentWorkIdx(normalized);
    if (videoRef.current) {
      videoRef.current.currentTime = HERO_WORK_STARTS[normalized];
      videoRef.current.play().catch(() => {});
    }
  };

  return (
    <section
      id="showreel"
      className="relative overflow-hidden border-b border-[#272730] bg-[#0A0A0B]"
    >
      {/* Right-aligned Uncropped Showreel Playback (Full Hero Height, Zero Vertical Gap) */}
      <div className="pointer-events-none relative mx-auto max-w-7xl px-4 pt-6 lg:absolute lg:inset-y-0 lg:right-0 lg:flex lg:h-full lg:w-auto lg:max-w-none lg:items-center lg:justify-end lg:p-0">
        <div className="relative aspect-video w-full overflow-hidden bg-[#0A0A0B] lg:h-full lg:w-auto">
          <video
            ref={videoRef}
            src="/videos/hero-reel.mp4"
            autoPlay
            loop
            muted
            playsInline
            onTimeUpdate={handleTimeUpdate}
            className="h-full w-full object-contain"
          />
          {/* Subtle overall dark overlay */}
          <div className="absolute inset-0 bg-[#0A0A0B]/10" />
          {/* Smooth left-to-right fade */}
          <div className="hidden lg:block absolute inset-y-0 left-0 w-[42%] bg-gradient-to-r from-[#0A0A0B] via-[#0A0A0B]/35 to-transparent" />
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-center px-4 py-10 sm:px-6 sm:py-14 lg:min-h-[540px] lg:px-8 lg:py-14">
        <div className="max-w-xl">
          {/* Bold Editorial Display Typography */}
          <h1 className="font-sans text-5xl font-black uppercase leading-[0.95] tracking-tighter text-zinc-100 sm:text-7xl lg:text-[82px]">
            VFX
            <br />
            <span className="text-[#F59E0B]">COMPOSITOR</span>
            <span className="mt-2 block text-2xl leading-none tracking-tight text-zinc-200 sm:text-4xl lg:text-[41px]">
              EUN BEEN LEE
            </span>
          </h1>

          {/* Concise Intro Copy (Localized) */}
          <p className="mt-6 max-w-xl whitespace-pre-line text-[clamp(12px,3.3vw,14px)] leading-relaxed tracking-[-0.02em] text-zinc-300/90 sm:text-sm sm:tracking-normal">
            {renderHighlightedText(dict.hero.subheadline, "font-bold text-amber-400")}
          </p>

          {/* Existing CTAs & Tool Logos (Mobile: Showreel -> Breakdowns -> Logos; Desktop: 2-col with Logos matched to Showreel width) */}
          <div className="mt-8 inline-grid grid-cols-1 gap-3.5 sm:grid-cols-[auto_auto]">
            <button
              type="button"
              onClick={() => setIsShowreelOpen(true)}
              className="order-1 inline-flex w-fit cursor-pointer items-center gap-2.5 rounded-xl bg-amber-500 px-5 py-3.5 text-sm font-bold text-zinc-950 shadow-[0_0_25px_rgba(245,158,11,0.3)] transition-all hover:bg-amber-400 hover:scale-[1.02] active:scale-[0.99] sm:col-start-1 sm:row-start-1"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>{dict.hero.watchShowreel}</span>
              <span className="rounded bg-black/15 px-1.5 py-0.5 font-mono text-xs">
                {dict.hero.duration}
              </span>
            </button>

            <a
              href={`/${locale}#works`}
              className="order-2 inline-flex w-fit items-center gap-2 rounded-xl border border-[#2D2D38] bg-[#141418]/85 px-5 py-3.5 text-sm font-medium text-zinc-200 backdrop-blur-sm transition-colors hover:border-zinc-500 hover:bg-[#202027] sm:col-start-2 sm:row-start-1"
            >
              <Layers className="h-4 w-4 text-amber-400" />
              <span>{dict.hero.viewWorks}</span>
            </a>

            {/* Tool Logos */}
            <div className="order-3 mt-4 flex w-full items-center justify-between gap-2 sm:col-start-1 sm:row-start-2 sm:mt-4.5">
              {TOOL_BADGES.map((tool) => (
                <ToolLogo key={tool} tool={tool} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom-Right Interactive Sharp-Square Carousel Control */}
        <div className="absolute right-6 bottom-6 z-20 hidden items-center gap-3 sm:flex lg:right-8">
          <button
            type="button"
            onClick={() => jumpToWorkIdx(currentWorkIdx - 1)}
            aria-label="Previous work"
            className="cursor-pointer p-1 text-zinc-300 transition-colors hover:text-[#F59E0B]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2">
            {HERO_WORK_STARTS.map((_, idx) => {
              const isActive = idx === currentWorkIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => jumpToWorkIdx(idx)}
                  aria-label={`Jump to work ${idx + 1}`}
                  className={`h-3 w-3 cursor-pointer rounded-none border-[1.5px] transition-colors ${
                    isActive
                      ? "border-[#F59E0B] bg-[#F59E0B]"
                      : "border-white bg-transparent hover:border-[#F59E0B]"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => jumpToWorkIdx(currentWorkIdx + 1)}
            aria-label="Next work"
            className="cursor-pointer p-1 text-zinc-300 transition-colors hover:text-[#F59E0B]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <ShowreelModal
        isOpen={isShowreelOpen}
        onClose={() => setIsShowreelOpen(false)}
        locale={locale}
      />
    </section>
  );
}
