import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";
import { isLocale, siteConfig } from "@/config/site";
import "../globals.css";

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const display = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return siteConfig.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEnglish = locale === "en";

  return {
    title: isEnglish
      ? "2AD Renov | Renovations in Rome"
      : "2AD Renov | Ristrutturazioni a Roma",
    description: isEnglish
      ? "Apartment and interior renovations in Rome, carefully managed from design to completion."
      : "Ristrutturazioni di appartamenti e ambienti a Roma, curate dalla progettazione alla consegna.",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body className={`${sans.variable} ${display.variable}`}>{children}</body>
    </html>
  );
}
