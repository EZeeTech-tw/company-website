import { notFound } from 'next/navigation';
export const dynamicParams = false;
export function generateStaticParams() { return [{locale:'zh'}, {locale:'en'}]; }
import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_TC } from "next/font/google";
import "../globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { brandName, defaultDescription, siteUrl } from "@/lib/site";
import { NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { translator } from '@/i18n/text';

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const notoSansTC = Noto_Sans_TC({
  variable: "--font-noto-sans-tc",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "宜智科技 EZeeTech｜先進工程技術與創新研發",
    template: "%s｜宜智科技 EZeeTech",
  },
  description: defaultDescription,
  icons: {
    icon: "/news/EZeeTech.png",
    apple: "/news/EZeeTech.png",
  },
  openGraph: {
    type: "website",
    locale: "zh_TW",
    siteName: "宜智科技 EZeeTech",
    title: "宜智科技 EZeeTech｜先進工程技術與創新研發",
    description:
      "整合複合材料結構設計、數位模擬、可製造性評估與快速打樣，讓創新構想更快走向真實應用。",
  },
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{locale?: string}>;
}>) {
  const requestedLocale = (await params).locale;
  if (requestedLocale !== 'en' && requestedLocale !== 'zh') notFound();
  const locale = requestedLocale;
  setRequestLocale(locale);
  const t = translator(locale);
  return (
    <html lang={locale === 'en' ? 'en' : 'zh-Hant'}>
      <body className={`${inter.variable} ${notoSansTC.variable} min-h-screen flex flex-col w-full min-w-0`}>
        <NextIntlClientProvider locale={locale} messages={{}}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@graph": [{"@type":"Organization","@id":siteUrl+"/#organization",
          name: t(brandName), url: siteUrl, description: t(defaultDescription),
          logo: `${siteUrl}/news/EZeeTech.png`, email: "info@ezeetech.tw",
          foundingDate: "2025",
          legalName: "EZeeTech Co., Ltd.",
          address: {"@type":"PostalAddress",addressLocality:"Taoyuan",addressCountry:"TW"},
          sameAs: ["https://www.linkedin.com/company/compositera/"], // TODO(eason): Confirm EZeeTech Inc. LinkedIn and other official profiles.
          brand: [{ "@type": "Brand", name: "Composita" }],
        }, {"@type":"WebSite","@id":siteUrl+"/#website",name:"EZeeTech",url:siteUrl,publisher:{"@id":siteUrl+"/#organization"}}]
        }).replace(/</g, "\\u003c") }} />
        <a href="#main-content" className="skip-link">
          {locale === 'en' ? 'Skip to main content' : '跳至主要內容'}
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1 w-full min-w-0" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
