"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Wrench } from "lucide-react";
import { getDictionary } from "@/i18n/dictionaries";
import { LayerIssue, Locale, WorkItem } from "@/types/portfolio";
import AlternatingImageCompare from "../AlternatingImageCompare";
import AovPassViewer from "../AovPassViewer";
import BeforeAfterSlider from "../BeforeAfterSlider";
import LayerImageViewer from "../LayerImageViewer";
import LayerVideoPlayer from "../LayerVideoPlayer";
import ModelViewer3D from "../ModelViewer3D";
import StepGliderNav from "../StepGliderNav";
import VfxDemoVisual from "../VfxDemoVisual";

interface WorkBreakdownV2Props {
  work: WorkItem;
  locale: Locale;
}

function formatStageLabel(label: string, idx: number): string {
  return label.replace(/^\d+\.\s*/, `${idx + 1}. `);
}

export default function WorkBreakdownV2({ work, locale }: WorkBreakdownV2Props) {
  const dict = getDictionary(locale);
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const visibleLayers = work.layers.filter(
    (layer) => layer.id !== "plate" && layer.id !== "final"
  );

  const handleJumpToLayer = (idx: number, layerId: string) => {
    setActiveLayerIdx(idx);
    document.getElementById(`layer-${layerId}`)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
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
        href={`/v2/${locale}#works`}
        className="inline-flex items-center gap-2 rounded-lg border border-[#272730] bg-[#18181D] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>{dict.breakdown.backToWorks}</span>
      </Link>

      {/* Title & Summary */}
      <div className="mt-6">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl lg:text-6xl">
          {work.title[locale]}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          {work.shortSummary[locale]}
        </p>
      </div>

      {/* Project Metadata Box (Left-aligned 4-row table, 1px smaller than summary) */}
      <section className="mt-8 rounded-2xl border border-[#272730] bg-[#18181D] p-5 sm:p-6">
        <div className="divide-y divide-[#272730]">
          {/* 1. 제작 기간 */}
          <div className="flex flex-col gap-2 py-3.5 first:pt-0 sm:flex-row sm:items-center sm:gap-4">
            <span className="w-32 shrink-0 text-[13px] font-bold text-zinc-200 sm:w-36 sm:text-[15px]">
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
            <span className="w-32 shrink-0 text-[13px] font-bold text-zinc-200 sm:w-36 sm:text-[15px]">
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

          {/* 3. 작업 내용 (#태그) */}
          <div className="flex flex-col gap-2 py-3.5 last:pb-0 sm:flex-row sm:items-center sm:gap-4">
            <span className="w-32 shrink-0 text-[13px] font-bold text-zinc-200 sm:w-36 sm:text-[15px]">
              {dict.breakdown.scopeLabel}
            </span>
            <div className="flex flex-wrap gap-2 sm:border-l sm:border-[#272730] sm:pl-5">
              {work.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[#2D2D38] bg-[#131317] px-3 py-1 text-[13px] font-medium text-zinc-200 sm:text-[15px]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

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
      <section>
        <h2 className="mb-2 text-3xl font-semibold text-zinc-100 sm:text-4xl">
          {dict.breakdown.layersTitle}
        </h2>
        <p className="mb-6 text-sm leading-relaxed text-zinc-400 sm:text-base">
          {dict.breakdown.layersSubtitle}
        </p>

        {/* Sticky Horizontal Glider Stage Selector */}
        <StepGliderNav
          items={visibleLayers.map((layer, idx) => ({
            id: layer.id,
            label: formatStageLabel(layer.label[locale], idx),
          }))}
          activeIndex={activeLayerIdx}
          onSelect={(idx) => {
            const target = visibleLayers[idx];
            if (target) handleJumpToLayer(idx, target.id);
          }}
          ariaLabel={dict.breakdown.layersTitle}
        />

        {/* Sequential Stages */}
        <div className="flex flex-col gap-10">
          {visibleLayers.map((layer, idx) => {
            const issuesToRender: LayerIssue[] =
              layer.issues && layer.issues.length > 0 ? layer.issues : [];
            const stageLabel = formatStageLabel(layer.label[locale], idx);

            return (
              <div
                key={layer.id}
                id={`layer-${layer.id}`}
                className="scroll-mt-24"
              >
                <h3 className="mb-3 text-[22px] font-semibold text-zinc-100 sm:text-[34px]">
                  {stageLabel}
                </h3>

                <div>
                  {layer.aovPasses && layer.aovPasses.length > 0 && (
                    <AovPassViewer passes={layer.aovPasses} locale={locale} />
                  )}

                  {issuesToRender.length > 0 ? (
                    <div className="flex flex-col gap-6 sm:gap-8">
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
                          return (
                            <div
                              key={issueIdx}
                              className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-6"
                            >
                              {/* Left: Auto-Alternating Compare, Swipe Compare Slider, or Single Media */}
                              <div className="lg:col-span-6">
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
                              <div className="flex flex-col gap-4 lg:col-span-6">
                                {issue.subtitle && (
                                  <h4 className="text-[22px] font-semibold tracking-tight text-zinc-100 sm:text-2xl">
                                    {issue.subtitle[locale]}
                                  </h4>
                                )}
                                {issue.challenge[locale]?.trim() && (
                                  <div className="rounded-xl border border-[#272730] bg-[#131317] p-4">
                                    <div className="mb-1.5 flex items-center gap-1.5 text-base font-semibold text-rose-400">
                                      <Wrench className="h-4 w-4" />
                                      <span>
                                        {dict.breakdown.challengeTitle}
                                        {issuesToRender.length > 1
                                          ? ` ${issueIdx + 1}`
                                          : ""}
                                      </span>
                                    </div>
                                    <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
                                      {issue.challenge[locale]}
                                    </p>
                                  </div>
                                )}

                                {issue.solution[locale]?.trim() && (
                                  <div className="rounded-xl border border-[#272730] bg-[#131317] p-4">
                                    <div className="mb-1.5 flex items-center gap-1.5 text-base font-semibold text-emerald-400">
                                      <CheckCircle2 className="h-4 w-4" />
                                      <span>
                                        {dict.breakdown.solutionTitle}
                                        {issuesToRender.length > 1
                                          ? ` ${issueIdx + 1}`
                                          : ""}
                                      </span>
                                    </div>
                                    <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
                                      {issue.solution[locale]}
                                    </p>
                                  </div>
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

                            {/* Bottom: Single Full-Width Box with 2-Split Content & Inset Center Divider */}
                            <div className="grid grid-cols-1 rounded-xl border border-[#272730] bg-[#131317] lg:grid-cols-[1fr_1px_1fr]">
                              <div className="p-4 sm:p-5">
                                <div className="mb-1.5 flex items-center gap-1.5 text-base font-semibold text-rose-400">
                                  <Wrench className="h-4 w-4" />
                                  <span>
                                    {dict.breakdown.challengeTitle}
                                    {issuesToRender.length > 1
                                      ? ` ${issueIdx + 1}`
                                      : ""}
                                  </span>
                                </div>
                                <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
                                  {issue.challenge[locale]}
                                </p>
                              </div>

                              <div className="mx-4 h-px bg-[#272730] lg:mx-0 lg:my-4 lg:h-auto lg:w-px" />

                              <div className="p-4 sm:p-5">
                                <div className="mb-1.5 flex items-center gap-1.5 text-base font-semibold text-emerald-400">
                                  <CheckCircle2 className="h-4 w-4" />
                                  <span>
                                    {dict.breakdown.solutionTitle}
                                    {issuesToRender.length > 1
                                      ? ` ${issueIdx + 1}`
                                      : ""}
                                  </span>
                                </div>
                                <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
                                  {issue.solution[locale]}
                                </p>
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
                    <ModelViewer3D modelSrc={layer.modelSrc} locale={locale} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Back Link */}
      <div className="mt-12">
        <Link
          href={`/v2/${locale}#works`}
          className="inline-flex items-center gap-2 rounded-lg border border-[#272730] bg-[#18181D] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{dict.breakdown.backToWorks}</span>
        </Link>
      </div>
    </main>
  );
}
