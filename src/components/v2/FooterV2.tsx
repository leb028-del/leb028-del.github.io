import React from "react";
import { getDictionary } from "@/i18n/dictionaries";
import { Locale } from "@/types/portfolio";

interface FooterV2Props {
  locale: Locale;
}

export default function FooterV2({ locale }: FooterV2Props) {
  const dict = getDictionary(locale);

  return (
    <footer className="border-t border-[#272730] bg-[#111114] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p className="font-mono text-xs text-zinc-400">
          {dict.footer.copyright}
        </p>
        <p className="font-mono text-[11px] text-zinc-500">
          {dict.footer.note}
        </p>
      </div>
    </footer>
  );
}
