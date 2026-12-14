import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NukeToolDetailView from "@/components/NukeToolDetailView";
import FooterV2 from "@/components/v2/FooterV2";
import HeaderV2 from "@/components/v2/HeaderV2";
import { nukeToolsData } from "@/data/nukeTools";
import { LOCALES } from "@/i18n/dictionaries";
import { Locale } from "@/types/portfolio";

interface V2ToolDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  const paths: { locale: string; slug: string }[] = [];
  for (const locale of LOCALES) {
    for (const tool of nukeToolsData) {
      paths.push({ locale, slug: tool.slug });
    }
  }
  return paths;
}

export async function generateMetadata({
  params,
}: V2ToolDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!LOCALES.includes(locale as Locale)) return {};
  const tool = nukeToolsData.find((t) => t.slug === slug);
  if (!tool) return {};
  return {
    title: `${tool.title[locale as Locale]} | NUKE Script Plug In`,
    description: tool.summary[locale as Locale],
  };
}

export default async function V2NukeToolDetailPage({
  params,
}: V2ToolDetailPageProps) {
  const { locale, slug } = await params;
  if (!LOCALES.includes(locale as Locale)) {
    notFound();
  }

  const tool = nukeToolsData.find((t) => t.slug === slug);
  if (!tool) {
    notFound();
  }

  const validLocale = locale as Locale;

  return (
    <div className="flex min-h-screen flex-col bg-[#111114] text-[#F4F4F6]">
      <HeaderV2 locale={validLocale} />
      <NukeToolDetailView tool={tool} locale={validLocale} basePath="/v2" />
      <FooterV2 locale={validLocale} />
    </div>
  );
}
