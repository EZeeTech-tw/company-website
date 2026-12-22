import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/Container';
import {PageHero} from '@/components/PageHero';
import {engineeringServices} from '@/lib/engineering-services';
import {getInsight, insightCopy} from '@/lib/insights';
import {siteUrl} from '@/lib/site';
import {localePath} from '@/lib/locale-path';
import {pageMetadata} from '@/lib/metadata';

type Props = {params: Promise<{locale: string; slug: string}>};
export const dynamicParams = false;

export function generateStaticParams() {
  return engineeringServices.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}: Props) {
  const {locale, slug} = await params;
  setRequestLocale(locale);
  const service = engineeringServices.find(item => item.slug === slug);
  if (!service) notFound();
  const en = locale === 'en';
  return pageMetadata(en ? service.enTitle : service.zhTitle, en ? service.enSummary : service.zhSummary, `/services/${slug}`);
}

export default async function EngineeringServicePage({params}: Props) {
  const {locale, slug} = await params;
  setRequestLocale(locale);
  const service = engineeringServices.find(item => item.slug === slug);
  if (!service) notFound();
  const en = locale === 'en';
  const title = en ? service.enTitle : service.zhTitle;
  const guide = getInsight(service.guide);

  const url = siteUrl + localePath('/services/'+slug,locale);
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'Service',name:title,description:en?service.enSummary:service.zhSummary,url,provider:{'@id':siteUrl+'/#organization'}},
    {'@type':'BreadcrumbList',itemListElement:[
      {'@type':'ListItem',position:1,name:en?'Home':'首頁',item:siteUrl+localePath('/',locale)},
      {'@type':'ListItem',position:2,name:en?'Services':'工程服務',item:siteUrl+localePath('/services',locale)},
      {'@type':'ListItem',position:3,name:title,item:url}
    ]}
  ]};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <PageHero eyebrow="COMPOSITA ENGINEERING SERVICES" title={title}
      description={en ? service.enSummary : service.zhSummary}
      breadcrumb={[{label: en ? 'Services' : '工程服務', href: '/services'}, {label: title}]}>
      <Link className="btn btn-primary" href="/contact?type=composita">{en ? 'Discuss your project' : '討論工程需求'} ↗</Link>
    </PageHero>
    <Container className="section-space">
      <div className="grid gap-6 md:grid-cols-2">
        <section className="feature-card">
          <h2>{en ? 'What to prepare' : '需求與準備資料'}</h2>
          <p>{en ? service.enInput : service.zhInput}</p>
        </section>
        <section className="feature-card">
          <h2>{en ? 'Engineering deliverables' : '工程交付內容'}</h2>
          <p>{en ? service.enOutput : service.zhOutput}</p>
        </section>
      </div>
      <div className="button-row mt-8">
        <Link className="text-link" href="/solutions/composita#sample-deliverables">{en ? 'View sample deliverables' : '查看示範交付物'} ↗</Link>
        {guide && <Link className="text-link" href={`/insights/${guide.slug}`}>{insightCopy(guide, locale).title} ↗</Link>}
      </div>
    </Container>
  </>;
}
