import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SkillsSection from "@/components/SkillsSection";
import WorksGallery from "@/components/WorksGallery";
import { LOCALES, getDictionary } from "@/i18n/dictionaries";
import { Locale } from "@/types/portfolio";

interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) {
    return {};
  }
  const dict = getDictionary(locale as Locale);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
  };
}

export default async function LocalePortfolioPage({ params }: LocalePageProps) {
  const { locale } = await params;
  if (!LOCALES.includes(locale as Locale)) {
    notFound();
  }

  const validLocale = locale as Locale;

  return (
    <div className="flex min-h-screen flex-col">
      <Header locale={validLocale} />
      <main className="flex-1">
        <HeroSection locale={validLocale} />
        <WorksGallery locale={validLocale} />
        <SkillsSection locale={validLocale} />
        <ContactSection locale={validLocale} />
      </main>
      <Footer locale={validLocale} />
    </div>
  );
}
