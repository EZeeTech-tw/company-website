import { setRequestLocale } from 'next-intl/server';
import { Container } from '@/components/Container';
import { Link } from '@/i18n/navigation';
import { pageMetadata } from '@/lib/metadata';
import { careerRoles, careerTeams } from '@/lib/careers';
export async function generateMetadata({params}:{params:Promise<{locale:string}>}) {
 const {locale}=await params;setRequestLocale(locale);
 return pageMetadata(locale==='en'?'Careers at EZeeTech':'加入 EZeeTech｜職涯機會',locale==='en'?'Explore engineering software, composites / CAE, mechanical engineering, business development and product design opportunities at EZeeTech.':'探索 EZeeTech 的工程軟體、複材／CAE、機械工程、商務開發與產品設計職缺。','/careers');
}
export default async function CareersPage({params}:{params:Promise<{locale:string}>}) {
 const {locale}=await params;setRequestLocale(locale);const l=locale==='en'?'en':'zh';const en=l==='en';
 return <div className="careers-world"><Container className="careers-shell">
  <section className="careers-opening"><p className="eyebrow">EZEETECH / CAREERS</p><h1>{en?'Help shape the next era of composite engineering.':'一起打造複材工程的下一個階段。'}</h1><p>{en?'We connect engineering expertise with software to make composite development easier to follow. Join us in building Composita and Composita OS.':'我們結合工程專業與軟體，讓複材開發流程更清楚、連貫。一起參與 Composita 與 Composita OS 的發展。'}</p><a href="#open-roles" className="careers-inline-link">{en?'Explore our roles':'查看職缺'}<span aria-hidden="true">↓</span></a></section>
  <section id="open-roles" className="careers-directory" aria-labelledby="careers-directory-heading"><div className="careers-directory-title"><h2 id="careers-directory-heading">{en?'OPEN POSITIONS':'開放職缺'}</h2><span>{en?`${careerRoles.length} roles`:`${careerRoles.length} 個職缺`}</span></div>
   {careerTeams.map(team=><div className="careers-team" key={team.id}><h3>{team[l]}<span>{careerRoles.filter(role=>role.team===team.id).length.toString().padStart(2,'0')}</span></h3><div>{careerRoles.filter(role=>role.team===team.id).map(role=><Link className="careers-position-row" href={`/careers/${role.id}`} id={role.id} key={role.id}><div><h4>{role.title[l]}</h4><p>{role.area[l]}</p></div><span className="careers-position-arrow" aria-hidden="true">↗</span></Link>)}</div></div>)}
   <p className="careers-directory-note">{en?'Primary work location: Zhongli District, Taoyuan, Taiwan. Employment type and compensation will be discussed with the team.':'主要工作地點：桃園市中壢區。聘用形式與薪資，請與團隊洽詢確認。'}</p>
  </section>
  <section className="careers-open-inquiry"><p>{en?'Have a different way to contribute?':'有其他想參與的方向？'}</p><a href="mailto:info@ezeetech.tw?subject=EZeeTech%20Careers%20Inquiry">info@ezeetech.tw<span aria-hidden="true">↗</span></a></section>
 </Container></div>;
}
