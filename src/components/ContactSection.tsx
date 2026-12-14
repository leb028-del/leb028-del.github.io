"use client";

import React, { useState } from "react";
import { Check, ChevronDown, Copy, FileDown, Mail, MapPin } from "lucide-react";
import { getDictionary } from "@/i18n/dictionaries";
import { Locale } from "@/types/portfolio";
import { renderHighlightedText } from "@/utils/highlightText";

interface ContactSectionProps {
  locale: Locale;
}

export default function ContactSection({ locale }: ContactSectionProps) {
  const dict = getDictionary(locale);
  const [copied, setCopied] = useState(false);
  const [showResumeOptions, setShowResumeOptions] = useState(false);

  const resumeLangLabels =
    locale === "ja"
      ? { ja: "日本語 PDF", ko: "韓国語 PDF" }
      : locale === "en"
        ? { ja: "Japanese PDF", ko: "Korean PDF" }
        : { ja: "일본어 (日本語)", ko: "한국어 (한국어)" };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(dict.contact.emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section id="contact" className="bg-[#131317] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#272730] bg-[#18181D] p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
                {dict.contact.sectionTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {renderHighlightedText(dict.contact.bio, "font-bold text-amber-400")}
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                <MapPin className="h-3.5 w-3.5" />
                <span>{dict.contact.availability}</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              {/* Email Copy Box */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#2D2D38] bg-[#111114] px-4 py-3">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                  <span className="truncate font-mono text-xs text-zinc-200 sm:text-sm">
                    {dict.contact.emailAddress}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#23232B] px-3 py-1.5 text-xs font-semibold text-zinc-100 transition-colors hover:bg-amber-500 hover:text-zinc-950"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>{dict.contact.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{dict.contact.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Resume PDF Download (Language Selector) */}
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setShowResumeOptions((prev) => !prev)}
                  aria-expanded={showResumeOptions}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3.5 text-sm font-bold text-zinc-950 transition-all hover:bg-amber-400"
                >
                  <FileDown className="h-4 w-4" />
                  <span>{dict.contact.downloadResume}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      showResumeOptions ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showResumeOptions && (
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href="/resume-ja.pdf"
                      download="LeeEunBeen_Resume_JA.pdf"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-[#141418] px-4 py-3 text-xs font-semibold text-zinc-100 transition-colors hover:border-amber-400 hover:bg-amber-500/15 hover:text-amber-300 sm:text-sm"
                    >
                      <FileDown className="h-4 w-4 text-amber-400" />
                      <span>{resumeLangLabels.ja}</span>
                    </a>
                    <a
                      href="/resume-ko.pdf"
                      download="LeeEunBeen_Resume_KO.pdf"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-[#141418] px-4 py-3 text-xs font-semibold text-zinc-100 transition-colors hover:border-amber-400 hover:bg-amber-500/15 hover:text-amber-300 sm:text-sm"
                    >
                      <FileDown className="h-4 w-4 text-amber-400" />
                      <span>{resumeLangLabels.ko}</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
