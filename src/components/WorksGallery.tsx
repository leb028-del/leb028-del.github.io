"use client";

import React, { useState } from "react";
import { getDictionary } from "@/i18n/dictionaries";
import { nukeToolsData } from "@/data/nukeTools";
import { worksData } from "@/data/works";
import { Locale, WorkCategory } from "@/types/portfolio";
import NukePluginHoverCard from "./NukePluginHoverCard";
import WorkHoverCard from "./WorkHoverCard";

interface WorksGalleryProps {
  locale: Locale;
}

const CATEGORIES: WorkCategory[] = [
  "all",
  "cg-integration",
  "set-extension",
  "keying",
  "rotoscoping",
  "cleanup",
];

const THUMB_BY_SLUG: Record<string, string> = {
  "3d-compositing-toys": "/images/thumbs/thumb-01.jpg",
  "2d-matte-painting-station": "/images/thumbs/thumb-02.jpg",
  "keyer-tatami-room": "/images/thumbs/thumb-03.jpg",
  "rotoscoping-ballet-studio": "/images/thumbs/thumb-04.jpg",
  "removing-table-cleanup": "/images/thumbs/thumb-05.jpg",
  "satellite-compositing": "/images/thumbs/thumb-06.jpg",
};

function splitTitle(fullTitle: string): { main: string; sub: string | null } {
  const idx = fullTitle.indexOf("-");
  if (idx === -1) {
    return { main: fullTitle.trim(), sub: null };
  }
  return {
    main: fullTitle.slice(0, idx).trim(),
    sub: fullTitle.slice(idx + 1).trim(),
  };
}

export default function WorksGallery({ locale }: WorksGalleryProps) {
  const dict = getDictionary(locale);
  const [selectedCategory, setSelectedCategory] = useState<WorkCategory>("all");

  const filteredWorks =
    selectedCategory === "all"
      ? worksData
      : worksData.filter((w) =>
          w.categories
            ? w.categories.includes(selectedCategory)
            : w.category === selectedCategory
        );

  return (
    <section
      id="works"
      className="border-b border-[#272730] bg-[#131317] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6">
          <div>
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-zinc-100 sm:text-[45px]">
              {dict.works.sectionTitle}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
              {dict.works.sectionDesc}
            </p>
          </div>

          {/* Category Filter Tabs (Single Row on Desktop) */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`cursor-pointer whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? "border-amber-500 bg-amber-500/15 text-amber-300"
                      : "border-[#272730] bg-[#18181D] text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"
                  }`}
                >
                  {dict.works.categories[cat]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimal Thumbnail Grid (Click Anywhere to View Breakdown) */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredWorks.map((work) => {
            const { main, sub } = splitTitle(work.title[locale]);
            const thumbSrc =
              THUMB_BY_SLUG[work.slug] ?? "/images/thumbs/thumb-01.jpg";

            return (
              <WorkHoverCard
                key={work.slug}
                href={`/${locale}/works/${work.slug}`}
                title={work.title[locale]}
                mainTitle={main}
                subTitle={sub}
                thumbSrc={thumbSrc}
                afterVideoSrc={
                  work.beforeAfter.mediaType === "video"
                    ? work.beforeAfter.afterSrc
                    : undefined
                }
              />
            );
          })}
        </div>

        {/* Divider & NUKE Tools Section */}
        <hr className="my-14 border-t border-[#272730] sm:my-16" />

        <div id="nuke-plugins" className="scroll-mt-24">
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-zinc-100 sm:text-[45px]">
            NUKE Tools
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {nukeToolsData.map((tool) => (
              <NukePluginHoverCard
                key={tool.slug}
                href={`/${locale}/tools/${tool.slug}`}
                title={tool.cardTitle}
                thumbImages={tool.thumbImages}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
