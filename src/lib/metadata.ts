import type { Metadata } from 'next';
import { getLocale } from 'next-intl/server';
import { translator } from '@/i18n/text';
import { brandName, siteUrl } from './site';
import { localePath } from './locale-path';
function limitText(text: string, length: number, locale: string) {
  if (Array.from(text).length <= length) return text;
  const prefix = Array.from(text).slice(0, length - 1).join('');
  const boundary = prefix.lastIndexOf(' ');
  return (locale === 'en' && boundary > prefix.length * 0.75 ? prefix.slice(0, boundary) : prefix).trimEnd().replace(/[,:;|–—]+$/, '').trimEnd() + '…';
}

export async function pageMetadata(title: string, description: string, path: string): Promise<Metadata> {
  const locale = await getLocale();
  const t = translator(locale);
  const url = localePath(path, locale);
  const suffix = locale === 'en' ? ' | EZeeTech' : ' | EZeeTech 宜智科技';
  title = limitText(t(title), 60 - suffix.length, locale);
  description = limitText(t(description), 155, locale);
  return {
    metadataBase: new URL(siteUrl),
    title: {absolute: `${title} | ${locale === 'en' ? 'EZeeTech' : 'EZeeTech 宜智科技'}`}, description,
    alternates: {canonical: url, languages: {'zh-Hant': localePath(path, 'zh'), en: localePath(path, 'en'), 'x-default': localePath(path, 'en')}},
    openGraph: {title, description, url, type: 'website', siteName: t(brandName), locale: locale === 'en' ? 'en_US' : 'zh_TW', alternateLocale: locale === 'en' ? 'zh_TW' : 'en_US', images: [{url:'/social/ezeetech-automotive-brand-v5.png',width:1200,height:630,alt:'EZeeTech — Automotive composite engineering solutions'}]},
    twitter: {card:'summary_large_image',title,description,images:['/social/ezeetech-automotive-brand-v5.png']}
  };
}
