"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight, CheckCircle2, Wrench } from "lucide-react";
import { NukeToolItem } from "@/data/nukeTools";
import { getDictionary } from "@/i18n/dictionaries";
import { Locale } from "@/types/portfolio";
import { renderHighlightedText } from "@/utils/highlightText";
import DemoVideoPlayer from "./DemoVideoPlayer";
import LayerImageViewer from "./LayerImageViewer";
import LayerVideoPlayer from "./LayerVideoPlayer";
import StepGliderNav from "./StepGliderNav";

interface NukeToolDetailViewProps {
  tool: NukeToolItem;
  locale: Locale;
  basePath?: "" | "/v2";
}

export default function NukeToolDetailView({
  tool,
  locale,
  basePath = "",
}: NukeToolDetailViewProps) {
  const dict = getDictionary(locale);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const processSectionRef = useRef<HTMLElement>(null);

  const activeStep = tool.steps[activeStepIdx] ?? tool.steps[0];

  const handleSelectStep = (idx: number) => {
    setActiveStepIdx(idx);
    processSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Top Back Link */}
      <Link
        href={`${basePath}/${locale}#nuke-plugins`}
        className="inline-flex items-center gap-2 rounded-lg border border-[#272730] bg-[#18181D] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>{dict.toolsPage.backToPortfolio}</span>
      </Link>

      {/* Plugin Overview */}
      {tool.efficiency && tool.shortcut ? (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left: Title & Related Work Link */}
          <div className="lg:col-span-5">
            <h1 className="break-keep text-3xl font-bold leading-tight tracking-tight text-zinc-100 sm:text-4xl lg:text-[42px]">
              {tool.title[locale]}
            </h1>
            {tool.relatedWorkSlug && tool.relatedWorkLabel && (
              <div className="mt-5">
                <Link
                  href={`${basePath}/${locale}/works/${tool.relatedWorkSlug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300 transition-colors hover:border-amber-400 hover:bg-amber-500/20 sm:text-sm"
                >
                  <span>{tool.relatedWorkLabel[locale]}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            )}
          </div>

          {/* Right: Shortcut / Environment / Efficiency Table */}
          <section className="rounded-2xl border border-[#272730] bg-[#18181D] p-5 sm:p-6 lg:col-span-7">
            <div className="divide-y divide-[#272730]">
              {/* 1. 단축키 */}
              <div className="flex flex-col gap-2 py-3.5 first:pt-0 sm:flex-row sm:items-center sm:gap-4">
                <span className="w-24 shrink-0 text-[13px] font-bold text-zinc-200 sm:w-28 sm:text-[15px]">
                  {locale === "ja" ? "ショートカット" : locale === "en" ? "Shortcut" : "단축키"}
                </span>
                <div className="flex items-center gap-3 sm:border-l sm:border-[#272730] sm:pl-5">
                  <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-mono text-[13px] font-semibold text-amber-300 sm:text-[15px]">
                    {tool.shortcut}
                  </span>
                </div>
              </div>

              {/* 2. 사용환경 (#태그) */}
              {tool.envTags && tool.envTags.length > 0 && (
                <div className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:gap-4">
                  <span className="w-24 shrink-0 text-[13px] font-bold text-zinc-200 sm:w-28 sm:text-[15px]">
                    {locale === "ja" ? "使用環境" : locale === "en" ? "Environment" : "사용환경"}
                  </span>
                  <div className="flex flex-wrap gap-2 sm:border-l sm:border-[#272730] sm:pl-5">
                    {tool.envTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#2D2D38] bg-[#131317] px-3 py-1 text-[13px] font-medium text-zinc-200 sm:text-[15px]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. 효과 */}
              <div className="flex flex-col gap-2 py-3.5 last:pb-0 sm:flex-row sm:items-start sm:gap-4">
                <span className="w-24 shrink-0 pt-0.5 text-[13px] font-bold text-zinc-200 sm:w-28 sm:text-[15px]">
                  {locale === "ja" ? "効果" : locale === "en" ? "Effect" : "효과"}
                </span>
                <div className="sm:border-l sm:border-[#272730] sm:pl-5">
                  {tool.efficiencyBullets && tool.efficiencyBullets.length > 0 ? (
                    <ul className="space-y-2">
                      {tool.efficiencyBullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2 text-[13px] leading-relaxed text-zinc-200 sm:text-[15px]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          <span>{bullet[locale]}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-justify text-[13px] leading-relaxed text-zinc-300 sm:text-[15px]">
                      {renderHighlightedText(
                        tool.efficiency[locale],
                        "font-bold text-emerald-400"
                      )}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <section className="mt-6 rounded-2xl border border-[#272730] bg-[#18181D] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center rounded bg-[#23232B] px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-400">
              {tool.badge[locale]}
            </span>

            {tool.relatedWorkSlug && tool.relatedWorkLabel && (
              <Link
                href={`${basePath}/${locale}/works/${tool.relatedWorkSlug}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300 transition-colors hover:border-amber-400 hover:bg-amber-500/20 sm:text-sm"
              >
                <span>{tool.relatedWorkLabel[locale]}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl lg:text-6xl">
            {tool.title[locale]}
          </h1>
          <p className="mt-2.5 text-justify text-sm leading-relaxed text-zinc-300 sm:text-base">
            {tool.summary[locale]}
          </p>
        </section>
      )}

      <hr className="my-10 border-t border-[#272730]" />

      {/* Plugin Development Process */}
      <section ref={processSectionRef} className="scroll-mt-20">
        <h2 className="mb-2 text-3xl font-semibold text-zinc-100 sm:text-4xl">
          {dict.toolsPage.processTitle}
        </h2>
        <p className="mb-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          {dict.toolsPage.processSubtitle}
        </p>

        {/* Sticky Horizontal Glider Step Selector */}
        <StepGliderNav
          items={tool.steps.map((step, idx) => ({
            id: step.id,
            label: step.label[locale].replace(/^\d+\.\s*/, `${idx + 1}. `),
          }))}
          activeIndex={activeStepIdx}
          onSelect={handleSelectStep}
          ariaLabel={dict.toolsPage.processTitle}
        />

        {/* Active Step Items */}
        {activeStep && (
          <div
            key={`${tool.slug}-${activeStep.id}`}
            className="scroll-mt-44"
          >
            <div
              className={`flex flex-col ${
                activeStep.items.length > 1 ? "gap-4" : "gap-6 sm:gap-8"
              }`}
            >
              {activeStep.items.map((item, itemIdx) => {
                const hasChallenge = Boolean(item.challenge[locale]?.trim());
                const hasSolution = Boolean(item.solution[locale]?.trim());
                const compactMultiItem =
                  activeStep.items.length > 1 && !item.fullWidth && !item.stacked;

                return (
                  <div
                    key={itemIdx}
                    className={
                      item.fullWidth || item.stacked
                        ? "flex flex-col gap-4"
                        : "grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-6"
                    }
                  >
                    {/* Left (or Top when stacked): Video, Screenshot, or Blank Placeholder */}
                    {!item.fullWidth && (
                      <div
                        className={
                          item.stacked
                            ? "mx-auto w-full max-w-3xl"
                            : compactMultiItem
                              ? "lg:col-span-5"
                              : "lg:col-span-6"
                        }
                      >
                        {item.stacked && item.mediaType === "video" && item.videoSrc ? (
                          <DemoVideoPlayer src={item.videoSrc} />
                        ) : (
                          <div className="aspect-video w-full overflow-hidden rounded-xl border border-[#272730] bg-[#0D0D10]">
                            {item.mediaType === "video" && item.videoSrc ? (
                              <LayerVideoPlayer src={item.videoSrc} />
                            ) : item.imageSrc ? (
                              <LayerImageViewer
                                src={item.imageSrc}
                                alt={item.subtitle?.[locale] ?? activeStep.label[locale]}
                                fit="contain"
                              />
                            ) : (
                              <div className="h-full w-full bg-[#0B0B0E]" />
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Right (or Below / Full-Width): Challenge & Solution */}
                    <div
                      className={
                        item.fullWidth || item.stacked
                          ? "flex flex-col gap-4"
                          : compactMultiItem
                            ? "flex flex-col gap-2.5 lg:col-span-7"
                            : "flex flex-col gap-4 lg:col-span-6"
                      }
                    >
                      {item.subtitle && (
                        <h3 className="text-[20px] font-semibold tracking-tight text-zinc-100 sm:text-2xl">
                          {item.subtitle[locale]}
                        </h3>
                      )}

                      {!item.fullWidth && !item.stacked ? (
                        <div className="flex flex-col text-left">
                          {hasChallenge && (
                            <div className="flex items-start gap-3.5">
                              <div className="flex flex-col items-center pt-1.5">
                                <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-rose-400 shadow-[0_0_10px_rgba(251,113,133,0.8)]" />
                                {hasSolution && (
                                  <>
                                    <span className="mt-1.5 h-12 w-px border-l border-dashed border-zinc-600" />
                                    <ArrowDown className="h-4 w-4 text-zinc-400" />
                                  </>
                                )}
                              </div>
                              <div className="min-w-0 flex-1 pb-3">
                                <span className="inline-flex items-center gap-1.5 rounded-md bg-rose-500/15 px-3 py-1 text-sm font-semibold text-rose-300">
                                  <Wrench className="h-4 w-4 shrink-0" />
                                  <span>{dict.toolsPage.challengeTitle}</span>
                                </span>
                                <p className="mt-1.5 text-left text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
                                  {renderHighlightedText(
                                    item.challenge[locale],
                                    "font-bold text-rose-400"
                                  )}
                                </p>
                              </div>
                            </div>
                          )}

                          {hasSolution && (
                            <div className="mt-3.5 flex items-start gap-3.5">
                              <div className="flex flex-col items-center pt-1.5">
                                <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-500/15 px-3 py-1 text-sm font-semibold text-emerald-300">
                                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                                  <span>
                                    {item.solutionTitleOverride?.[locale] ??
                                      dict.toolsPage.solutionTitle}
                                  </span>
                                </span>
                                <p className="mt-1.5 text-left text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
                                  {renderHighlightedText(
                                    item.solution[locale],
                                    "font-bold text-emerald-400"
                                  )}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <>
                          {hasChallenge && (
                            <div className="rounded-xl border border-[#272730] bg-[#131317] p-4">
                              <div className="mb-1.5 flex items-center gap-1.5 text-base font-semibold text-rose-400">
                                <Wrench className="h-4 w-4" />
                                <span>{dict.toolsPage.challengeTitle}</span>
                              </div>
                              <p className="text-justify text-xs leading-relaxed text-zinc-300 sm:text-sm">
                                {renderHighlightedText(
                                  item.challenge[locale],
                                  "font-bold text-rose-400"
                                )}
                              </p>
                            </div>
                          )}

                          {hasSolution && (
                            <div className="rounded-xl border border-[#272730] bg-[#131317] p-4">
                              <div
                                className={`mb-1.5 flex items-center gap-2 text-emerald-400 ${
                                  !item.subtitle && !hasChallenge
                                    ? "text-lg font-bold sm:text-xl"
                                    : "text-base font-semibold"
                                }`}
                              >
                                <CheckCircle2
                                  className={
                                    !item.subtitle && !hasChallenge
                                      ? "h-5 w-5 shrink-0"
                                      : "h-4 w-4 shrink-0"
                                  }
                                />
                                <span>
                                  {item.solutionTitleOverride?.[locale] ??
                                    dict.toolsPage.solutionTitle}
                                </span>
                              </div>
                              <p className="text-justify text-xs leading-relaxed text-zinc-300 sm:text-sm">
                                {renderHighlightedText(
                                  item.solution[locale],
                                  "font-bold text-emerald-400"
                                )}
                              </p>
                              {item.solutionBullets && item.solutionBullets.length > 0 && (
                                <ul className="mt-3 space-y-2">
                                  {item.solutionBullets.map((bullet, bIdx) => (
                                    <li
                                      key={bIdx}
                                      className="flex items-start gap-2 text-xs leading-relaxed text-zinc-200 sm:text-sm"
                                    >
                                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                                      <span>
                                        {renderHighlightedText(
                                          bullet[locale],
                                          "font-bold text-emerald-400"
                                        )}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Bottom Back Link */}
      <div className="mt-12">
        <Link
          href={`${basePath}/${locale}#nuke-plugins`}
          className="inline-flex items-center gap-2 rounded-lg border border-[#272730] bg-[#18181D] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{dict.toolsPage.backToPortfolio}</span>
        </Link>
      </div>
    </main>
  );
}
