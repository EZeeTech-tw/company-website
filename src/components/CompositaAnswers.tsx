import {Link} from '@/i18n/navigation';
import {Container} from '@/components/Container';
import {compositaCopy} from '@/lib/composita-copy';
import {siteUrl} from '@/lib/site';

export function CompositaAnswers({en}: {en: boolean}) {
  const copy = en ? compositaCopy.en : compositaCopy.zh;
  const root = siteUrl + (en ? '' : '/zh');
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'Service',name:'Composita',url:root+'/solutions/composita',description:copy.summary,serviceType:'Carbon fiber composite engineering and manufacturing',provider:{'@id':siteUrl+'/#organization'},areaServed:'Worldwide',audience:{'@type':'Audience',audienceType:'Drone, robotics and hardware teams'}},
    {'@type':'FAQPage',mainEntity:copy.faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))},
    {'@type':'BreadcrumbList',itemListElement:[
      {'@type':'ListItem',position:1,name:en?'Home':'首頁',item:root},
      {'@type':'ListItem',position:2,name:'Composita',item:root+'/solutions/composita'},
    ]},
  ]};
  return <Container className="section-space">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}} />
    <p>{en?'CAD review → layup design, FEA and DFM → prototype and production manufacturing → machining, inserts and surface finishing → quality control and shipping.':'CAD 審查 → 鋪層設計、FEA 與 DFM → 打樣與量產 → 機加工、嵌件與表面處理 → 品質檢查與出貨。'}</p>
    <section id="case-studies" className="mt-10">
      <h2>{en?'Case studies':'工程案例'}</h2>
      <p>{en?'Customer details under NDA.':'客戶資料受保密協議保護。'}</p>
      <div className="grid gap-6 mt-4 md:grid-cols-2">
        {copy.cases.map(([title,result])=><article className="feature-card" key={title}><h3>{title}</h3><p>{result}</p></article>)}
      </div>
    </section>
    <section className="mt-10">
      <h2>{en?'Carbon fiber or metal?':'碳纖維還是金屬？'}</h2>
      <p>{copy.comparison}</p>
      <Link className="text-link" href="/insights/carbon-fiber-vs-aluminum">{en?'Compare carbon fiber and aluminum':'比較碳纖維與鋁合金'} ↗</Link>
    </section>
    <section className="mt-10">
      <h2>{en?'Frequently asked questions':'常見問題'}</h2>
      <dl className="grid gap-4 mt-4">{copy.faq.map(([question,answer])=><div className="feature-card" key={question}><dt className="font-semibold">{question}</dt><dd>{answer}</dd></div>)}</dl>
      <Link className="text-link mt-4 inline-block" href="/waitlist">{en?'Join the Composita OS early-access waitlist':'加入 Composita OS 搶先體驗候補名單'} ↗</Link>
    </section>
  </Container>;
}
