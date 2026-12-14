"use client";

import React, { useEffect, useState } from "react";
import { Layers } from "lucide-react";
import { AovPassItem, Locale } from "@/types/portfolio";

interface AovPassViewerProps {
  passes: AovPassItem[];
  locale: Locale;
}

const TITLE_BY_LOCALE: Record<Locale, string> = {
  ja: "AOVパス ビューア",
  en: "AOV Pass Inspector",
  ko: "AOV 패스 뷰어",
};

const SUBTITLE_BY_LOCALE: Record<Locale, string> = {
  ja: "クリックしてパスごとの画面を確認できます",
  en: "Click a pass button to inspect each layer",
  ko: "클릭하여 패스별 화면을 확인할 수 있습니다",
};

/** Interactive AOV pass viewer with full-width pass selector buttons and instant switching. */
export default function AovPassViewer({ passes, locale }: AovPassViewerProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [passes]);

  const safeIdx = activeIdx < passes.length ? activeIdx : 0;
  const activePass = passes[safeIdx] ?? passes[0];

  if (!activePass) return null;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold tracking-wide text-zinc-300 sm:text-sm">
        <span className="inline-flex items-center gap-2">
          <Layers className="h-4 w-4 text-amber-400" />
          <span>{TITLE_BY_LOCALE[locale]}</span>
        </span>
        <span className="text-xs font-normal text-zinc-400">
          {SUBTITLE_BY_LOCALE[locale]}
        </span>
      </div>

      {/* Full-Width Pass Selector Buttons */}
      <div className="mb-2.5 grid w-full grid-cols-3 gap-1.5 sm:flex sm:flex-wrap">
        {passes.map((pass, idx) => {
          const isActive = idx === safeIdx;
          return (
            <button
              key={pass.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`min-w-0 cursor-pointer whitespace-nowrap rounded-lg border px-2.5 py-2 text-center font-mono text-[11px] transition-colors max-sm:truncate sm:flex-auto sm:text-xs ${
                isActive
                  ? "border-amber-500/60 bg-amber-500/15 font-semibold text-amber-300"
                  : "border-[#272730] bg-[#141418] text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"
              }`}
              title={pass.label}
            >
              {pass.label}
            </button>
          );
        })}
      </div>

      {/* Pass Preview with Instant Switching & Top-Left Pass Name */}
      <div className="relative aspect-video w-full select-none overflow-hidden rounded-xl border border-[#272730] bg-[#0D0D10]">
        {passes.map((pass, idx) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={pass.id}
            src={pass.src}
            alt={pass.label}
            draggable={false}
            className={`pointer-events-none absolute inset-0 h-full w-full select-none object-cover ${
              idx === safeIdx ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}

        <div className="pointer-events-none absolute top-3.5 left-4 z-10 font-mono text-sm font-semibold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] sm:text-base">
          {activePass.label}
        </div>
      </div>
    </div>
  );
}
