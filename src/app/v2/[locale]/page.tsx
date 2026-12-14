import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactV2 from "@/components/v2/ContactV2";
import FooterV2 from "@/components/v2/FooterV2";
import HeaderV2 from "@/components/v2/HeaderV2";
import HeroV2 from "@/components/v2/HeroV2";
import SkillsV2 from "@/components/v2/SkillsV2";
import WorksGalleryV2 from "@/components/v2/WorksGalleryV2";
import { LOCALES, getDictionary } from "@/i18n/dictionaries";
import { Locale } from "@/types/portfolio";

interface V2LocalePageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: V2LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) {
    return {};
  }
  const dict = getDictionary(locale as Locale);
  return {
    title: `${dict.meta.title} (Minimal White)`,
    description: dict.meta.description,
  };
}

export default async function V2PortfolioPage({ params }: V2LocalePageProps) {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) {
    notFound();
  }

  const validLocale = locale as Locale;

  return (
    <div className="flex min-h-screen flex-col bg-[#111114] text-[#F4F4F6]">
      <HeaderV2 locale={validLocale} />
      <main className="flex-1">
        <HeroV2 locale={validLocale} />
        <WorksGalleryV2 locale={validLocale} />
        <SkillsV2 locale={validLocale} />
        <ContactV2 locale={validLocale} />
      </main>
      <FooterV2 locale={validLocale} />
    </div>
  );
}
