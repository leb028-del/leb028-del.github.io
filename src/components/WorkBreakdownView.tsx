"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Wrench } from "lucide-react";
import { getDictionary } from "@/i18n/dictionaries";
import { LayerIssue, Locale, WorkItem } from "@/types/portfolio";
import { renderHighlightedText } from "@/utils/highlightText";
import AlternatingImageCompare from "./AlternatingImageCompare";
import AovPassViewer from "./AovPassViewer";
import BeforeAfterSlider from "./BeforeAfterSlider";
import LayerImageViewer from "./LayerImageViewer";
import LayerVideoPlayer from "./LayerVideoPlayer";
import ModelViewer3D from "./ModelViewer3D";
import StepGliderNav from "./StepGliderNav";
import VfxDemoVisual from "./VfxDemoVisual";

interface WorkBreakdownViewProps {
  work: WorkItem;
  locale: Locale;
}

function formatStageLabel(label: string, idx: number): string {
  return label.replace(/^\d+\.\s*/, `${idx + 1}. `);
}

export default function WorkBreakdownView({
  work,
  locale,
}: WorkBreakdownViewProps) {
  const dict = getDictionary(locale);
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const stageSectionRef = useRef<HTMLElement>(null);
  const visibleLayers = work.layers.filter(
    (layer) => layer.id !== "plate" && layer.id !== "final"
  );
  const activeLayer = visibleLayers[activeLayerIdx] ?? visibleLayers[0];

  // Preload all stage images in the background so switching stages is instant
  useEffect(() => {
    const urls = new Set<string>();
    for (const layer of visibleLayers) {
      if (layer.mediaType === "image" && layer.src) urls.add(layer.src);
      for (const issue of layer.issues ?? []) {
        const m1 = issue.mediaType ?? layer.mediaType;
        if (m1 === "image" && issue.src) urls.add(issue.src);
        if (
          (issue.secondaryMediaType ?? "image") === "image" &&
          issue.secondarySrc
        ) {
          urls.add(issue.secondarySrc);
        }
        if (
          (issue.tertiaryMediaType ?? "image") === "image" &&
          issue.tertiarySrc
        ) {
          urls.add(issue.tertiarySrc);
        }
      }
      for (const pass of layer.aovPasses ?? []) {
        urls.add(pass.src);
      }
    }
    urls.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [work.slug]);

  const handleSelectStage = (idx: number) => {
    setActiveLayerIdx(idx);
    stageSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const renderLayerMedia = (
    mediaType: "image" | "video" | "demo",
    src?: string,
    demoVariant?: "plate" | "key" | "cg" | "final",
    altText?: string,
    fallbackVariant: "plate" | "key" | "cg" | "final" = "final"
  ) => {
    if (mediaType === "video" && src) {
      return <LayerVideoPlayer src={src} />;
    }
    if (mediaType === "image" && src) {
      return (
        <LayerImageViewer
          src={src}
          alt={altText ?? work.title[locale]}
        />
      );
    }
    return (
      <VfxDemoVisual
        theme={work.beforeAfter.demoTheme}
        variant={demoVariant ?? fallbackVariant}
      />
    );
  };

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Back Link */}
      <Link
        href={`/${locale}#works`}
        className="inline-flex items-center gap-2 rounded-lg border border-[#272730] bg-[#18181D] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>{dict.breakdown.backToWorks}</span>
      </Link>

      {/* Title, Summary & Project Metadata */}
      {(() => {
        const [mainTitle, ...subParts] = work.title[locale].split(" - ");
        const subTitle = subParts.join(" - ");
        const summaryLabel =
          locale === "ko" ? "한줄 설명" : locale === "ja" ? "概要" : "Summary";

        const tagsList = (
          <div className="flex flex-wrap gap-2">
            {work.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[#2D2D38] bg-[#131317] px-3 py-1 text-[13px] font-medium text-zinc-200 sm:text-[15px]"
              >
                #{tag}
              </span>
            ))}
          </div>
        );

        const metadataTable = (
          <div className="divide-y divide-[#272730]">
            {/* 1. 제작 기간 */}
            <div className="flex flex-col gap-2 py-3.5 first:pt-0 sm:flex-row sm:items-center sm:gap-4">
              <span className="w-28 shrink-0 text-[13px] font-bold text-zinc-200 sm:w-32 sm:text-[15px]">
                {dict.breakdown.durationLabel}
              </span>
              <div className="flex items-center gap-3 sm:border-l sm:border-[#272730] sm:pl-5">
                <span className="text-[13px] font-medium text-zinc-200 sm:text-[15px]">
                  {work.duration?.[locale] ?? dict.breakdown.durationValue}
                </span>
              </div>
            </div>

            {/* 2. 사용 프로그램 */}
            <div className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:gap-4">
              <span className="w-28 shrink-0 text-[13px] font-bold text-zinc-200 sm:w-32 sm:text-[15px]">
                {dict.breakdown.toolsLabel}
              </span>
              <div className="flex flex-wrap gap-2 sm:border-l sm:border-[#272730] sm:pl-5">
                {work.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-[13px] font-medium text-amber-300 sm:text-[15px]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* 3. 한줄 설명 */}
            <div className="flex flex-col gap-2 py-3.5 last:pb-0 sm:flex-row sm:items-start sm:gap-4">
              <span className="w-28 shrink-0 pt-0.5 text-[13px] font-bold text-zinc-200 sm:w-32 sm:text-[15px]">
                {summaryLabel}
              </span>
              <div className="min-w-0 flex-1 sm:border-l sm:border-[#272730] sm:pl-5">
                <p className="w-full text-justify text-[13px] font-medium leading-relaxed text-zinc-200 sm:text-[15px]">
                  {work.shortSummary[locale].replace(/\n/g, " ")}
                </p>
              </div>
            </div>
          </div>
        );

        return (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
            <div className="lg:col-span-4">
              <h1 className="break-keep text-3xl font-bold leading-tight tracking-tight text-zinc-100 sm:text-4xl lg:text-[32px] xl:text-[36px]">
                {mainTitle}
              </h1>
              {subTitle && (
                <p className="mt-2 break-keep text-lg font-medium tracking-tight text-zinc-300 sm:text-xl lg:text-[22px]">
                  -{subTitle}
                </p>
              )}
              <div className="mt-5">{tagsList}</div>
            </div>

            <section className="rounded-2xl border border-[#272730] bg-[#18181D] p-5 sm:p-6 lg:col-span-8">
              {metadataTable}
            </section>
          </div>
        );
      })()}

      {/* Subtle Divider matching Metadata Box width */}
      <hr className="my-10 border-t border-[#272730]" />

      {/* Before / After Interactive Comparison */}
      <section>
        <h2 className="mb-2 text-3xl font-semibold text-zinc-100 sm:text-4xl">
          {dict.breakdown.beforeAfterTitle}
        </h2>
        <p className="mb-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
          {dict.breakdown.beforeAfterSubtitle}
        </p>
        <BeforeAfterSlider
          beforeLabel={work.beforeAfter.beforeLabel}
          afterLabel={work.beforeAfter.afterLabel}
          beforeSrc={work.beforeAfter.beforeSrc}
          afterSrc={work.beforeAfter.afterSrc}
          mediaType={work.beforeAfter.mediaType}
          demoTheme={work.beforeAfter.demoTheme}
          dragHint={dict.works.dragHint}
        />
      </section>

      <hr className="my-10 border-t border-[#272730]" />

      {/* Step-by-Step Problem & Solution (Blog-style Sequential Flow) */}
      <section ref={stageSectionRef} className="scroll-mt-20">
        <h2 className="mb-2 text-3xl font-semibold text-zinc-100 sm:text-4xl">
          {dict.breakdown.layersTitle}
        </h2>
        <p className="mb-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          {dict.breakdown.layersSubtitle}
        </p>

        {/* Sticky Horizontal Glider Stage Selector */}
        <StepGliderNav
          items={visibleLayers.map((layer, idx) => ({
            id: layer.id,
            label: formatStageLabel(layer.label[locale], idx),
          }))}
          activeIndex={activeLayerIdx}
          onSelect={handleSelectStage}
          ariaLabel={dict.breakdown.layersTitle}
          breakAfterIndex={
            work.slug === "satellite-compositing" && locale === "ja"
              ? 4
              : undefined
          }
        />

        {/* Active Stage */}
        {activeLayer && (() => {
          const layer = activeLayer;
          const issuesToRender: LayerIssue[] =
            layer.issues && layer.issues.length > 0 ? layer.issues : [];

          return (
            <div
              key={layer.id}
              id={`layer-${layer.id}`}
              className="scroll-mt-44"
            >
                <div>
                  {layer.aovPasses && layer.aovPasses.length > 0 && (
                    <div className="mx-auto max-w-5xl">
                      <AovPassViewer passes={layer.aovPasses} locale={locale} />
                    </div>
                  )}

                  {issuesToRender.length > 0 ? (
                    <div
                      className={`flex flex-col ${
                        issuesToRender.length > 1
                          ? "gap-4"
                          : "gap-6 sm:gap-8"
                      }`}
                    >
                      {issuesToRender.map((issue, issueIdx) => {
                        const mediaType = issue.mediaType ?? layer.mediaType;
                        const src = issue.src ?? layer.src;
                        const demoVariant =
                          issue.demoVariant ?? layer.demoVariant;
                        const isSideBySide =
                          Boolean(issue.sideBySideCompare) &&
                          (issue.secondaryMediaType === "none" ||
                            (Boolean(src) && Boolean(issue.secondarySrc)));
                        const isSideBySideAutoToggle =
                          isSideBySide &&
                          Boolean(issue.autoToggle) &&
                          Boolean(src) &&
                          Boolean(issue.secondarySrc);
                        const isSideBySideCompare =
                          isSideBySide &&
                          !isSideBySideAutoToggle &&
                          Boolean(issue.compareSlider) &&
                          Boolean(src) &&
                          Boolean(issue.secondarySrc);
                        const isCompareSlider =
                          !isSideBySide &&
                          Boolean(issue.compareSlider) &&
                          Boolean(src) &&
                          Boolean(issue.secondarySrc);
                        const isTripleMedia =
                          Boolean(src) &&
                          Boolean(issue.secondarySrc) &&
                          Boolean(issue.tertiarySrc);
                        const isSingleMedia =
                          !isSideBySide && issue.secondaryMediaType === "none";
                        const secondaryMediaType =
                          issue.secondaryMediaType &&
                          issue.secondaryMediaType !== "none"
                            ? issue.secondaryMediaType
                            : issue.secondarySrc
                              ? "image"
                              : "demo";

                        if (isSideBySide) {
                          const compactTwoIssue =
                            issuesToRender.length > 1 &&
                            !(
                              (work.slug === "satellite-compositing" &&
                                layer.id === "additional-lighting") ||
                              (work.slug === "3d-compositing-toys" &&
                                (layer.id === "aov-comp" ||
                                  layer.id === "roto-grade"))
                            );
                          return (
                            <div
                              key={issueIdx}
                              className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-6"
                            >
                              {/* Left: Auto-Alternating Compare, Swipe Compare Slider, or Single Media */}
                              <div
                                className={
                                  compactTwoIssue ? "lg:col-span-5" : "lg:col-span-6"
                                }
                              >
                                {isSideBySideAutoToggle ? (
                                  <AlternatingImageCompare
                                    beforeSrc={src!}
                                    afterSrc={issue.secondarySrc!}
                                    beforeLabel={dict.breakdown.challengeTitle}
                                    afterLabel={dict.breakdown.solutionTitle}
                                  />
                                ) : isSideBySideCompare ? (
                                  <BeforeAfterSlider
                                    beforeLabel={dict.breakdown.challengeTitle}
                                    afterLabel={dict.breakdown.solutionTitle}
                                    beforeSrc={src}
                                    afterSrc={issue.secondarySrc}
                                    mediaType="image"
                                    demoTheme={work.beforeAfter.demoTheme}
                                    dragHint={dict.works.dragHint}
                                  />
                                ) : (
                                  <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#272730] bg-[#0D0D10]">
                                    {renderLayerMedia(
                                      mediaType,
                                      src,
                                      demoVariant,
                                      `${layer.label[locale]} - ${issueIdx + 1}`,
                                      layer.demoVariant
                                    )}
                                  </div>
                                )}
                              </div>

                              {/* Right: Stacked Challenge (top) & Solution (bottom) */}
                              <div
                                className={`flex flex-col ${
                                  compactTwoIssue
                                    ? "gap-2.5 lg:col-span-7"
                                    : "gap-4 lg:col-span-6"
                                }`}
                              >
                                {issue.subtitle && (
                                  <h4 className="text-[22px] font-semibold tracking-tight text-zinc-100 sm:text-2xl">
                                    {issue.subtitle[locale]}
                                  </h4>
                                )}
                                <div className="flex flex-col text-left">
                                  {issue.challenge[locale]?.trim() && (
                                    <div className="flex items-start gap-3.5">
                                      <div className="flex flex-col items-center pt-1.5">
                                        <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-rose-400 shadow-[0_0_10px_rgba(251,113,133,0.8)]" />
                                        {issue.solution[locale]?.trim() && (
                                          <>
                                            <span className="mt-1.5 h-12 w-px border-l border-dashed border-zinc-600" />
                                            <ArrowDown className="h-4 w-4 text-zinc-400" />
                                          </>
                                        )}
                                      </div>
                                      <div className="min-w-0 flex-1 pb-3">
                                        <span className="inline-flex items-center gap-1.5 rounded-md bg-rose-500/15 px-3 py-1 text-sm font-semibold text-rose-300">
                                          <Wrench className="h-4 w-4 shrink-0" />
                                          <span>
                                            {dict.breakdown.challengeTitle}
                                            {issuesToRender.length > 1
                                              ? ` ${issueIdx + 1}`
                                              : ""}
                                          </span>
                                        </span>
                                        <p className="mt-1.5 text-left text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
                                          {renderHighlightedText(
                                            issue.challenge[locale],
                                            "font-bold text-rose-400"
                                          )}
                                        </p>
                                      </div>
                                    </div>
                                  )}

                                  {issue.solution[locale]?.trim() && (
                                    <div className="mt-3.5 flex items-start gap-3.5">
                                      <div className="flex flex-col items-center pt-1.5">
                                        <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                                      </div>
                                      <div className="min-w-0 flex-1">
                                        <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/15 px-3 py-1 text-sm font-semibold text-emerald-300">
                                          <CheckCircle2 className="h-4 w-4 shrink-0" />
                                          <span>
                                            {dict.breakdown.solutionTitle}
                                            {issuesToRender.length > 1
                                              ? ` ${issueIdx + 1}`
                                              : ""}
                                          </span>
                                        </span>
                                        {!issue.challenge[locale]?.trim() &&
                                        issue.solution[locale].includes("\n") ? (
                                          <ul className="mt-2 space-y-2.5 text-left text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
                                            {issue.solution[locale]
                                              .split("\n")
                                              .map((line) => line.trim())
                                              .filter(Boolean)
                                              .map((line, lineIdx) => (
                                                <li
                                                  key={lineIdx}
                                                  className="flex items-start gap-2.5"
                                                >
                                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                                                  <span>
                                                    {renderHighlightedText(
                                                      line,
                                                      "font-bold text-emerald-400"
                                                    )}
                                                  </span>
                                                </li>
                                              ))}
                                          </ul>
                                        ) : (
                                          <p className="mt-1.5 text-left text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
                                            {renderHighlightedText(
                                              issue.solution[locale],
                                              "font-bold text-emerald-400"
                                            )}
                                          </p>
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </div>

                                {issue.actionLink && (
                                  <Link
                                    href={`/${locale}/tools/${issue.actionLink.toolSlug}`}
                                    className="inline-flex w-fit self-start items-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-bold text-zinc-950 shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-all hover:bg-amber-400"
                                  >
                                    <span>{issue.actionLink.label[locale]}</span>
                                    <ArrowUpRight className="h-4 w-4" />
                                  </Link>
                                )}
                              </div>
                            </div>
                          );
                        }

                        return (
                          <div key={issueIdx} className="flex flex-col gap-4">
                            {/* Top: Compare Slider, Single Full-Width, or 2-Split Images / Media */}
                            {isCompareSlider ? (
                              <BeforeAfterSlider
                                beforeLabel={dict.breakdown.challengeTitle}
                                afterLabel={dict.breakdown.solutionTitle}
                                beforeSrc={src}
                                afterSrc={issue.secondarySrc}
                                mediaType="image"
                                demoTheme={work.beforeAfter.demoTheme}
                                dragHint={dict.works.dragHint}
                              />
                            ) : isTripleMedia ? (
                              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                                <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#272730] bg-[#0D0D10]">
                                  {renderLayerMedia(
                                    mediaType,
                                    src,
                                    demoVariant,
                                    `${layer.label[locale]} - ${issueIdx + 1} (1)`,
                                    layer.demoVariant
                                  )}
                                </div>
                                <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#272730] bg-[#0D0D10]">
                                  {renderLayerMedia(
                                    secondaryMediaType,
                                    issue.secondarySrc,
                                    issue.secondaryDemoVariant ?? "cg",
                                    `${layer.label[locale]} - ${issueIdx + 1} (2)`,
                                    layer.demoVariant
                                  )}
                                </div>
                                <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#272730] bg-[#0D0D10]">
                                  {renderLayerMedia(
                                    issue.tertiaryMediaType ?? "image",
                                    issue.tertiarySrc,
                                    "cg",
                                    `${layer.label[locale]} - ${issueIdx + 1} (3)`,
                                    layer.demoVariant
                                  )}
                                </div>
                              </div>
                            ) : isSingleMedia ? (
                              <div className="mx-auto aspect-video w-full max-w-3xl overflow-hidden rounded-xl border border-[#272730] bg-[#0D0D10]">
                                {renderLayerMedia(
                                  mediaType,
                                  src,
                                  demoVariant,
                                  `${layer.label[locale]} - ${issueIdx + 1}`,
                                  layer.demoVariant
                                )}
                              </div>
                            ) : (
                              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                                <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#272730] bg-[#0D0D10]">
                                  {renderLayerMedia(
                                    mediaType,
                                    src,
                                    demoVariant,
                                    `${layer.label[locale]} - ${issueIdx + 1} (1)`,
                                    layer.demoVariant
                                  )}
                                </div>
                                <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#272730] bg-[#0D0D10]">
                                  {renderLayerMedia(
                                    secondaryMediaType,
                                    issue.secondarySrc,
                                    issue.secondaryDemoVariant ?? "cg",
                                    `${layer.label[locale]} - ${issueIdx + 1} (2)`,
                                    layer.demoVariant
                                  )}
                                </div>
                              </div>
                            )}

                            {/* Bottom: Horizontal Flow */}
                            <div className="grid grid-cols-1 gap-4 pt-1 text-left lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6">
                              {/* Left: Challenge */}
                              <div className="flex items-start gap-3">
                                <span className="mt-2 h-3.5 w-3.5 shrink-0 rounded-full bg-rose-400 shadow-[0_0_10px_rgba(251,113,133,0.8)]" />
                                <div className="min-w-0 flex-1">
                                  <span className="inline-flex items-center gap-1.5 rounded-md bg-rose-500/15 px-3 py-1 text-sm font-semibold text-rose-300">
                                    <Wrench className="h-4 w-4 shrink-0" />
                                    <span>
                                      {dict.breakdown.challengeTitle}
                                      {issuesToRender.length > 1
                                        ? ` ${issueIdx + 1}`
                                        : ""}
                                    </span>
                                  </span>
                                  <p className="mt-1.5 text-left text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
                                    {renderHighlightedText(
                                      issue.challenge[locale],
                                      "font-bold text-rose-400"
                                    )}
                                  </p>
                                </div>
                              </div>

                              {/* Center: Horizontal Connector Arrow on Desktop / Downward on Mobile */}
                              <div className="flex items-center justify-center lg:px-1">
                                <div className="hidden items-center gap-1 lg:flex">
                                  <span className="h-px w-8 border-t border-dashed border-zinc-600" />
                                  <ArrowRight className="h-4 w-4 text-zinc-400" />
                                </div>
                                <div className="flex flex-col items-center gap-1 lg:hidden">
                                  <span className="h-5 w-px border-l border-dashed border-zinc-600" />
                                  <ArrowDown className="h-4 w-4 text-zinc-400" />
                                </div>
                              </div>

                              {/* Right: Solution */}
                              <div className="flex items-start gap-3">
                                <span className="mt-2 h-3.5 w-3.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                                <div className="min-w-0 flex-1">
                                  <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/15 px-3 py-1 text-sm font-semibold text-emerald-300">
                                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                                    <span>
                                      {dict.breakdown.solutionTitle}
                                      {issuesToRender.length > 1
                                        ? ` ${issueIdx + 1}`
                                        : ""}
                                    </span>
                                  </span>
                                  <p className="mt-1.5 text-left text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
                                    {renderHighlightedText(
                                      issue.solution[locale],
                                      "font-bold text-emerald-400"
                                    )}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : !layer.modelSrc &&
                    !(layer.aovPasses && layer.aovPasses.length > 0) ? (
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                      <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#272730] bg-[#0D0D10]">
                        {renderLayerMedia(
                          layer.mediaType,
                          layer.src,
                          layer.demoVariant,
                          layer.label[locale],
                          layer.demoVariant
                        )}
                      </div>
                      <div className="hidden lg:block" />
                    </div>
                  ) : null}

                  {layer.modelSrc && (
                    <div className="mx-auto max-w-5xl">
                      <ModelViewer3D modelSrc={layer.modelSrc} locale={locale} />
                    </div>
                  )}
                </div>
              </div>
          );
        })()}
      </section>

      {/* Bottom Back Link */}
      <div className="mt-12">
        <Link
          href={`/${locale}#works`}
          className="inline-flex items-center gap-2 rounded-lg border border-[#272730] bg-[#18181D] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{dict.breakdown.backToWorks}</span>
        </Link>
      </div>
    </main>
  );
}
