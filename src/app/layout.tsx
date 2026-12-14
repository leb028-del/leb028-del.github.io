import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_JP, Noto_Sans_KR } from "next/font/google";
import MobileScrollToTop from "@/components/MobileScrollToTop";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-kr",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lee Eun Been (イ・ウンビン) | VFX 2D Compositor Portfolio",
  description:
    "VFX 2D Compositor Portfolio of Lee Eun Been featuring Nuke 3D compositing, 2D matte painting, keying, rotoscoping, and cleanup breakdowns.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${inter.variable} ${notoSansJP.variable} ${notoSansKR.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#111114] text-[#F4F4F6] flex flex-col selection:bg-amber-500/30 selection:text-amber-200">
        {children}
        <MobileScrollToTop />
      </body>
    </html>
  );
}
