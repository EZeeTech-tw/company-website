import {insights} from '@/lib/insights';
import {siteUrl} from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  const lines = [
    '# EZeeTech',
    '',
    '> EZeeTech Co., Ltd. is based in Taoyuan, Taiwan. Its Composita service provides carbon-fiber engineering and manufacturing from CAD review to finished parts, with no minimum order and overseas shipping. Composita OS is in development.',
    '',
    '## Services and contact',
    '',
    `- [Composita](${siteUrl}/solutions/composita): Carbon-fiber design, FEA, manufacturing, finishing and shipping.`,
    `- [Case studies](${siteUrl}/solutions/composita#case-studies): Anonymized drone housing and automation equipment results.`,
    `- [Contact](${siteUrl}/contact): Engineering inquiries and quotations.`,
    `- [Composita OS](${siteUrl}/waitlist): Platform in development with an early-access waitlist.`,
    '',
    '## Engineering insights',
    '',
    ...insights.map(article => `- [${article.en.title}](${siteUrl}/insights/${article.slug}): ${article.en.summary}`),
    '',
    '## 繁體中文',
    '',
    `- [Composita 碳纖維設計與製造](${siteUrl}/zh/solutions/composita)`,
    `- [工程案例](${siteUrl}/zh/solutions/composita#case-studies)`,
    `- [聯絡宜智科技](${siteUrl}/zh/contact)`,
    `- [Composita OS 候補名單](${siteUrl}/zh/waitlist): 平台開發中。`,
    ...insights.map(article => `- [${article.zh.title}](${siteUrl}/zh/insights/${article.slug}): ${article.zh.summary}`),
  ];
  return new Response(lines.join('\n')+'\n', {headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
