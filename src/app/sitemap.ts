import contentDates from "@/lib/content-dates.json";
import newsDates from "@/lib/news-content-dates.json";
import type { MetadataRoute } from 'next';
import { getNewsList } from '@/lib/news';
import { siteUrl } from '@/lib/site';
import { engineeringServices } from '@/lib/engineering-services';
import { insights } from '@/lib/insights';
import { careerRoles } from '@/lib/careers';
import { localePath } from '@/lib/locale-path';
export default function sitemap(): MetadataRoute.Sitemap {
  const entries = (path: string, frequency: 'monthly' | 'yearly', priority: number, lastModified: string) => ['en', 'zh'].map(locale => ({
    url: siteUrl + localePath(path, locale),
    alternates: { languages: { 'zh-Hant': siteUrl + localePath(path, 'zh'), en: siteUrl + localePath(path, 'en'), 'x-default': siteUrl + localePath(path, 'en') } },
    changeFrequency: frequency, priority, lastModified,
  }));
  return [
    ...['/','/solutions/composita','/about','/technology','/news','/contact','/insights','/services','/waitlist','/careers'].flatMap(path => entries(path, 'monthly', path === '/' ? 1 : 0.8, contentDates[path as keyof typeof contentDates])),
    ...engineeringServices.flatMap(service => entries(`/services/${service.slug}`, 'monthly', 0.8, contentDates.servicesDetail)),
    ...careerRoles.flatMap(role => entries(`/careers/${role.id}`, 'monthly', 0.7, contentDates.careersDetail)),
    ...insights.flatMap(article => entries(`/insights/${article.slug}`, 'monthly', 0.7, contentDates['/insights'])),
    ...getNewsList().flatMap(post => entries(`/news/${post.slug}`, 'yearly', 0.6, newsDates[post.slug as keyof typeof newsDates] || post.meta.date)),
  ];
}
