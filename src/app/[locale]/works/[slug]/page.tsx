import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import WorkBreakdownView from "@/components/WorkBreakdownView";
import { worksData } from "@/data/works";
import { LOCALES } from "@/i18n/dictionaries";
import { Locale } from "@/types/portfolio";

interface WorkDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  const paths: { locale: string; slug: string }[] = [];
  for (const locale of LOCALES) {
    for (const work of worksData) {
      paths.push({ locale, slug: work.slug });
    }
  }
  return paths;
}

export async function generateMetadata({
  params,
}: WorkDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!LOCALES.includes(locale as Locale)) return {};
  const work = worksData.find((w) => w.slug === slug);
  if (!work) return {};
  return {
    title: `${work.title[locale as Locale]} | Breakdown`,
    description: work.shortSummary[locale as Locale],
  };
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { locale, slug } = await params;
  if (!LOCALES.includes(locale as Locale)) {
    notFound();
  }

  const work = worksData.find((w) => w.slug === slug);
  if (!work) {
    notFound();
  }

  const validLocale = locale as Locale;

  return (
    <div className="flex min-h-screen flex-col">
      <Header locale={validLocale} />
      <WorkBreakdownView work={work} locale={validLocale} />
      <Footer locale={validLocale} />
    </div>
  );
}
