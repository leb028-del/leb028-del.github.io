import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import NukeToolDetailView from "@/components/NukeToolDetailView";
import { nukeToolsData } from "@/data/nukeTools";
import { LOCALES } from "@/i18n/dictionaries";
import { Locale } from "@/types/portfolio";

interface ToolDetailPageProps {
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
}: ToolDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!LOCALES.includes(locale as Locale)) return {};
  const tool = nukeToolsData.find((t) => t.slug === slug);
  if (!tool) return {};
  return {
    title: `${tool.title[locale as Locale]} | NUKE Script Plug In`,
    description: tool.summary[locale as Locale],
  };
}

export default async function NukeToolDetailPage({
  params,
}: ToolDetailPageProps) {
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
    <div className="flex min-h-screen flex-col">
      <Header locale={validLocale} />
      <NukeToolDetailView tool={tool} locale={validLocale} />
      <Footer locale={validLocale} />
    </div>
  );
}
