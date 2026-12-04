import { setRequestLocale } from 'next-intl/server';
import { Container } from '@/components/Container';
import { PageHero } from '@/components/PageHero';
import { pageMetadata } from '@/lib/metadata';
import roles from '../../../../content/careers/roles.json';

export async function generateMetadata({params}:{params:Promise<{locale:string}>}) {
 const {locale}=await params;setRequestLocale(locale);
 return pageMetadata(locale==='en'?'Careers at EZeeTech':'加入 EZeeTech｜職涯機會',locale==='en'?'Explore business development and mechanical engineering opportunities at EZeeTech, the team behind Composita and Composita OS.':'探索 EZeeTech 的商務開發與機械工程職缺，一起參與 Composita 工程服務與 Composita OS 的發展。','/careers');
}
export default async function CareersPage({params}:{params:Promise<{locale:string}>}) {
 const {locale}=await params;setRequestLocale(locale);const l=locale==='en'?'en':'zh';const en=l==='en';
 return <>
 <PageHero variant="careers-hero" eyebrow="CAREERS / EZEETECH" title={en?'Build what comes next.':'一起，打造下一步。'} description={en?'Bring business and engineering closer together. Explore opportunities with the team developing Composita engineering services and Composita OS.':'讓商務與工程更緊密。與我們一起參與 Composita 工程服務，以及 Composita OS 的開發。'}>
  <div className="button-row"><a href="#open-roles" className="btn btn-primary">{en?'Explore open roles ↓':'查看職缺 ↓'}</a><a className="btn btn-ghost" href="mailto:info@ezeetech.tw?subject=EZeeTech%20Careers%20Inquiry">{en?'Recruitment inquiries ↗':'招募洽詢 ↗'}</a></div>
 </PageHero>
 <section className="careers-context"><Container><div><p className="eyebrow">OUR WORK</p><h2>{en?'From engineering questions to practical work.':'從工程問題，走向實際開發。'}</h2></div><p>{en?'Our work connects composite structural design, simulation, prototyping and engineering software. We value clear assumptions, thoughtful communication and work that others can review.':'我們的工作涵蓋複材結構設計、模擬、原型開發與工程軟體。重視清楚的假設、充分的溝通，以及能被他人檢閱的工作成果。'}</p></Container></section>
 <section id="open-roles" className="careers-roles" aria-labelledby="careers-roles-heading"><Container className="section-space"><div className="careers-section-heading"><div><p className="eyebrow">OPEN ROLES</p><h2 id="careers-roles-heading">{en?'Find your next contribution.':'找到你能發揮的地方。'}</h2></div><span className="careers-count">{en?`${roles.length} opportunities`:`${roles.length} 個職缺`}</span></div>
 <p className="careers-role-note">{en?'Explore the discussion areas below. Location, employment type, compensation and final responsibilities will be confirmed with the team.':'以下為職務交流方向。工作地點、聘用形式、薪資及最終職責，請與團隊洽詢確認。'}</p>
 <div className="careers-role-list">{roles.map((role,index)=><article className="careers-role" id={role.id} key={role.id}><div className="careers-role-top"><span className="careers-role-number" aria-hidden="true">0{index+1}</span><div><p className="eyebrow">{role.area[l]}</p><h3>{role.title[l]}</h3><p>{role.summary[l]}</p></div><a className="btn btn-primary" href={`mailto:info@ezeetech.tw?subject=${encodeURIComponent(`EZeeTech Careers - ${role.title.en}`)}`}>{en?'Discuss this role ↗':'洽詢此職缺 ↗'}</a></div>
 <details><summary>{en?'Explore the role':'了解職務方向'}<span aria-hidden="true">+</span></summary><div className="careers-role-details"><div><h4>{en?'Work we would discuss':'預計討論的工作方向'}</h4><ul>{role.focus[l].map(item=><li key={item}>{item}</li>)}</ul></div><div><h4>{en?'Experience that could help':'有助於此職務的經驗'}</h4><ul>{role.experience[l].map(item=><li key={item}>{item}</li>)}</ul></div></div></details></article>)}</div>
 </Container></section>
 <section className="careers-inquiry"><Container><div><p className="eyebrow">START A CONVERSATION</p><h2>{en?'Tell us where you could contribute.':'告訴我們，你想參與什麼。'}</h2><p>{en?'Mention the role you are interested in, a short introduction and any relevant work you would like to share. We can discuss the role details from there.':'來信註明有興趣的職缺，簡單介紹自己，也歡迎附上相關作品或經驗，再一起討論職務細節。'}</p></div><a className="text-link" href="mailto:info@ezeetech.tw?subject=EZeeTech%20Careers%20Inquiry">info@ezeetech.tw ↗</a></Container></section>
 </>;
}
