import type { Metadata } from "next";
import { notFound } from "next/navigation";
import FooterV2 from "@/components/v2/FooterV2";
import HeaderV2 from "@/components/v2/HeaderV2";
import WorkBreakdownV2 from "@/components/v2/WorkBreakdownV2";
import { worksData } from "@/data/works";
import { LOCALES } from "@/i18n/dictionaries";
import { Locale } from "@/types/portfolio";

interface V2WorkDetailPageProps {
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
}: V2WorkDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!LOCALES.includes(locale as Locale)) return {};
  const work = worksData.find((w) => w.slug === slug);
  if (!work) return {};
  return {
    title: `${work.title[locale as Locale]} | Breakdown`,
    description: work.shortSummary[locale as Locale],
  };
}

export default async function V2WorkDetailPage({
  params,
}: V2WorkDetailPageProps) {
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
    <div className="flex min-h-screen flex-col bg-[#111114] text-[#F4F4F6]">
      <HeaderV2 locale={validLocale} />
      <WorkBreakdownV2 work={work} locale={validLocale} />
      <FooterV2 locale={validLocale} />
    </div>
  );
}
