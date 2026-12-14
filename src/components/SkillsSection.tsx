import React from "react";
import { CheckCircle2, Cpu, Layers } from "lucide-react";
import { getDictionary } from "@/i18n/dictionaries";
import { Locale } from "@/types/portfolio";

interface SkillsSectionProps {
  locale: Locale;
}

export default function SkillsSection({ locale }: SkillsSectionProps) {
  const dict = getDictionary(locale);
  const icons = [Layers, Cpu];

  return (
    <section
      id="skills"
      className="border-b border-[#272730] bg-[#111114] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-zinc-100 sm:text-[45px]">
            {dict.skills.sectionTitle}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {dict.skills.sectionDesc}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {dict.skills.groups.map((group, idx) => {
            const Icon = icons[idx % icons.length];
            const isWide = idx === 0;
            return (
              <div
                key={group.title}
                className={`flex h-full flex-col rounded-2xl border border-[#272730] bg-[#18181D] p-6 ${
                  isWide ? "md:col-span-2" : ""
                }`}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    {group.title}
                  </h3>
                </div>

                <ul
                  className={
                    isWide
                      ? "grid flex-1 content-between gap-x-8 gap-y-4 sm:grid-cols-2"
                      : "space-y-3"
                  }
                >
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-500/80" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
