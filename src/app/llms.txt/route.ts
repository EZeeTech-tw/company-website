import {insights} from '@/lib/insights';
import {engineeringServices} from '@/lib/engineering-services';
import {siteUrl} from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  const lines = [
    '# EZeeTech',
    '',
    '> EZeeTech Co., Ltd. is an engineering design and manufacturing company based in Taoyuan, Taiwan, serving crewed and uncrewed vehicle teams, including automotive, UAV, ground and surface vehicle applications. Composita provides one-stop carbon-fiber engineering and manufacturing from CAD review through production, finishing, quality control and shipping, with no minimum order. Projects can include custom carbon-fiber structures, metal insert integration and joint reinforcement. Composita OS is in development.',
    '',
    '## Services',
    '',
    `- [Engineering services](${siteUrl}/services): Scope, process and deliverables.`,
    ...engineeringServices.map(s=>`- [${s.enTitle}](${siteUrl}/services/${s.slug}): ${s.enSummary}`),
    `- [Composita](${siteUrl}/solutions/composita): Carbon-fiber engineering and manufacturing.`,
    `- [Composita OS](${siteUrl}/waitlist): In development; early-access waitlist.`,
    `- [News](${siteUrl}/news): Company updates.`,
    `- [Contact](${siteUrl}/contact): Engineering inquiries.`,
    '',
    '## Engineering insights',
    '',
    ...insights.map(a=>`- [${a.en.title}](${siteUrl}/insights/${a.slug}): ${a.en.summary}`),
    '',
    '## 繁體中文',
    '',
    `- [工程服務](${siteUrl}/zh/services)`,
    ...engineeringServices.map(s=>`- [${s.zhTitle}](${siteUrl}/zh/services/${s.slug}): ${s.zhSummary}`),
    `- [Composita](${siteUrl}/zh/solutions/composita)`,
    `- [Composita OS](${siteUrl}/zh/waitlist): 開發中，搶先體驗候補名單。`,
    `- [新聞](${siteUrl}/zh/news)`,
    `- [聯絡我們](${siteUrl}/zh/contact)`,
    ...insights.map(a=>`- [${a.zh.title}](${siteUrl}/zh/insights/${a.slug}): ${a.zh.summary}`),
  ];
  return new Response(lines.join('\n') + '\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
