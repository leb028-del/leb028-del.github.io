import React from "react";
import { nukeToolsData } from "@/data/nukeTools";
import { worksData } from "@/data/works";
import { Locale } from "@/types/portfolio";
import NukePluginHoverCard from "../NukePluginHoverCard";
import WorkHoverCard from "../WorkHoverCard";

interface WorksGalleryV2Props {
  locale: Locale;
}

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

export default function WorksGalleryV2({ locale }: WorksGalleryV2Props) {
  return (
    <section id="works" className="border-b border-[#272730] bg-[#131317] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
          Click to View Breakdown
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {worksData.map((work) => {
            const { main, sub } = splitTitle(work.title[locale]);
            const thumbSrc =
              THUMB_BY_SLUG[work.slug] ?? "/images/thumbs/thumb-01.jpg";

            return (
              <WorkHoverCard
                key={work.slug}
                href={`/v2/${locale}/works/${work.slug}`}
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

        <hr className="my-14 border-t border-[#272730] sm:my-16" />

        <div id="nuke-plugins" className="scroll-mt-24">
          <h2 className="text-center text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
            NUKE Tools
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {nukeToolsData.map((tool) => (
              <NukePluginHoverCard
                key={tool.slug}
                href={`/v2/${locale}/tools/${tool.slug}`}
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
