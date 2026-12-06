import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/navigation';
import { Container } from '@/components/Container';
import { pageMetadata } from '@/lib/metadata';
import { careerRoles, careerTeams, getCareerRole, careerEmail } from '@/lib/careers';
type Props={params:Promise<{locale:string;slug:string}>};
export function generateStaticParams() { return careerRoles.map(role=>({slug:role.id})); }
export async function generateMetadata({params}:Props) {
 const {locale,slug}=await params;setRequestLocale(locale);const role=getCareerRole(slug);
 if(!role)return {title:locale==='en'?'Role not found':'找不到職缺',robots:{index:false}};
 const l=locale==='en'?'en':'zh';return pageMetadata(`${role.title[l]} — ${l==='en'?'Careers':'職涯機會'}`,role.summary[l],`/careers/${role.id}`);
}
export default async function CareerRolePage({params}:Props) {
 const {locale,slug}=await params;setRequestLocale(locale);const role=getCareerRole(slug);if(!role)notFound();
 const l=locale==='en'?'en':'zh';const en=l==='en';const team=careerTeams.find(t=>t.id===role.team);
 return <div className="careers-world"><Container className="careers-shell careers-detail-shell">
  <Link href="/careers#open-roles" className="careers-back"><span aria-hidden="true">←</span>{en?'All open positions':'全部職缺'}</Link>
  <header className="careers-role-heading"><p className="eyebrow">EZEETECH / {team?.en.toUpperCase()}</p><h1>{role.title[l]}</h1><p>{role.area[l]}</p></header>
  <div className="careers-detail-layout"><article className="careers-detail-body">
   <section><h2>{en?'About EZeeTech':'關於 EZeeTech'}</h2><p>{en?'EZeeTech brings together composite structural design, simulation, prototyping and engineering software. Our Composita engineering services connect design decisions with practical development, while Composita OS is an agent platform in development for composite analysis workflows.':'EZeeTech 結合複材結構設計、模擬、原型開發與工程軟體。Composita 工程服務串聯設計決策與實際開發；Composita OS 則是開發中的複材分析 Agent 平台。'}</p></section>
   <section><h2>{en?'About the role':'關於這個職務'}</h2><p>{role.summary[l]}</p></section>
   <section><h2>{en?'What you would work on':'工作方向'}</h2><ul>{role.focus[l].map(item=><li key={item}>{item}</li>)}</ul></section>
   <section><h2>{en?'Experience that helps':'我們重視的經驗'}</h2><ul>{role.experience[l].map(item=><li key={item}>{item}</li>)}</ul></section>
   <section id="how-to-apply"><h2>{en?'How to apply':'如何應徵'}</h2><p>{en?'Email a short introduction and your resume to ':'請將簡短自我介紹與履歷寄至 '}<a href={careerEmail(role.title.en)}>info@ezeetech.tw</a>{en?'. Tell us why this role interests you and share relevant work, a portfolio or code if you have it.':'，告訴我們對這個職務有興趣的原因，也歡迎附上相關作品、作品集或程式碼。'}</p><div className="careers-email-subject"><span>{en?'EMAIL SUBJECT':'郵件主旨'}</span><code>EZeeTech Careers - {role.title.en}</code></div></section>
  </article><aside className="careers-apply-panel" aria-label={en?'Application details':'應徵資訊'}><p className="eyebrow">LET’S TALK</p><h2>{en?'Bring your perspective.':'帶著你的想法，來聊聊。'}</h2><p>{en?'Start with your experience and the work you want to do.':'從你的經驗，以及你想投入的工作開始。'}</p><a href={careerEmail(role.title.en)} className="btn btn-primary">{en?'Apply by email ↗':'寄信應徵 ↗'}</a><dl><div><dt>{en?'Team':'團隊方向'}</dt><dd>{team?.[l]}</dd></div><div><dt>{en?'Primary work location':'主要工作地點'}</dt><dd>{en?'Zhongli District, Taoyuan, Taiwan':'桃園市中壢區'}</dd></div><div><dt>{en?'Employment type':'聘用形式'}</dt><dd>{en?'To be discussed':'洽詢確認'}</dd></div><div><dt>{en?'Compensation':'薪資'}</dt><dd>{en?'To be discussed':'洽詢確認'}</dd></div></dl></aside></div>
  <footer className="careers-detail-footer"><Link href="/careers#open-roles">← {en?'Explore other roles':'瀏覽其他職缺'}</Link><span>EZeeTech / Composita</span></footer>
 </Container></div>;
}
