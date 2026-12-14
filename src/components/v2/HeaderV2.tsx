"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FileDown, Globe, Menu, X } from "lucide-react";
import { LOCALE_LABELS, LOCALES, getDictionary } from "@/i18n/dictionaries";
import { Locale } from "@/types/portfolio";

interface HeaderV2Props {
  locale: Locale;
}

export default function HeaderV2({ locale }: HeaderV2Props) {
  const dict = getDictionary(locale);
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSwitchLocale = (targetLocale: Locale) => {
    if (targetLocale === locale) return;
    const segments = pathname.split("/");
    if (segments.length > 2 && segments[1] === "v2" && LOCALES.includes(segments[2] as Locale)) {
      segments[2] = targetLocale;
      router.push(segments.join("/") || `/v2/${targetLocale}`, { scroll: false });
    } else {
      router.push(`/v2/${targetLocale}`, { scroll: false });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#272730] bg-[#111114]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Language Switcher + Brand */}
        <div className="flex items-center gap-3 sm:gap-5">
          <div
            className="flex items-center rounded-lg border border-[#2D2D38] bg-[#18181D] p-0.5 shadow-inner"
            role="group"
            aria-label="Language switcher"
          >
            <span className="hidden pl-2 pr-1 text-[#71717A] sm:inline-flex">
              <Globe className="h-3.5 w-3.5" />
            </span>
            {LOCALES.map((loc) => {
              const isActive = loc === locale;
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => handleSwitchLocale(loc)}
                  aria-pressed={isActive}
                  className={`cursor-pointer rounded-md px-2.5 py-1 font-mono text-xs font-semibold tracking-wider transition-all ${
                    isActive
                      ? "bg-amber-500 text-zinc-950 shadow-sm"
                      : "text-zinc-400 hover:bg-zinc-800/70 hover:text-zinc-100"
                  }`}
                >
                  {LOCALE_LABELS[loc]}
                </button>
              );
            })}
          </div>

          <Link
            href={`/v2/${locale}`}
            className="hidden items-center gap-2.5 sm:flex group"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 text-[#F59E0B] transition-transform group-hover:scale-105"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="square"
            >
              <path d="M19 4H6v16h13M6 12h10" />
            </svg>
            <span className="font-sans text-sm font-black uppercase tracking-wider text-zinc-100">
              EUN BEEN LEE
            </span>
            <span className="hidden border-l border-zinc-700 pl-2.5 text-[10px] font-medium leading-tight text-zinc-400 md:inline-block">
              VFX
              <br />
              Compositor
            </span>
          </Link>
        </div>

        {/* Center Navigation */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-400 md:flex">
          <Link
            href={`/v2/${locale}#showreel`}
            className="transition-colors hover:text-zinc-100"
          >
            {dict.nav.showreel}
          </Link>
          <Link
            href={`/v2/${locale}#works`}
            className="transition-colors hover:text-zinc-100"
          >
            {dict.nav.works}
          </Link>
          <Link
            href={`/v2/${locale}#nuke-plugins`}
            className={`transition-colors hover:text-zinc-100 ${
              pathname?.includes("/tools") ? "text-amber-400 font-semibold" : ""
            }`}
          >
            {dict.nav.tools}
          </Link>
          <Link
            href={`/v2/${locale}#skills`}
            className="transition-colors hover:text-zinc-100"
          >
            {dict.nav.skills}
          </Link>
          <Link
            href={`/v2/${locale}#contact`}
            className="transition-colors hover:text-zinc-100"
          >
            {dict.nav.contact}
          </Link>
        </nav>

        {/* Right: Resume PDF CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2">
          <a
            href={`/v2/${locale}#contact`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1.5 text-xs font-semibold text-amber-300 transition-all hover:border-amber-400 hover:bg-amber-500/20 sm:px-3.5 sm:text-sm"
          >
            <FileDown className="h-4 w-4 shrink-0" />
            <span className="max-w-[96px] truncate sm:max-w-none">
              {dict.nav.resumeBtn}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#2D2D38] bg-[#18181D] text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav className="border-t border-[#272730] bg-[#111114] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1 text-sm font-medium text-zinc-300">
            <Link
              href={`/v2/${locale}#showreel`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 transition-colors hover:bg-[#1C1C22] hover:text-white"
            >
              {dict.nav.showreel}
            </Link>
            <Link
              href={`/v2/${locale}#works`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 transition-colors hover:bg-[#1C1C22] hover:text-white"
            >
              {dict.nav.works}
            </Link>
            <Link
              href={`/v2/${locale}#nuke-plugins`}
              onClick={() => setMobileMenuOpen(false)}
              className={`rounded-lg px-3 py-2 transition-colors hover:bg-[#1C1C22] hover:text-white ${
                pathname?.includes("/tools") ? "text-amber-400 font-semibold" : ""
              }`}
            >
              {dict.nav.tools}
            </Link>
            <Link
              href={`/v2/${locale}#skills`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 transition-colors hover:bg-[#1C1C22] hover:text-white"
            >
              {dict.nav.skills}
            </Link>
            <Link
              href={`/v2/${locale}#contact`}
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 transition-colors hover:bg-[#1C1C22] hover:text-white"
            >
              {dict.nav.contact}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
