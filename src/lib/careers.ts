import roles from '../../content/careers/roles.json';
export const careerRoles = roles;
export const careerTeams = [
 {id:'engineering',en:'Engineering',zh:'工程研發'},
 {id:'business',en:'Business Development',zh:'商務開發'},
 {id:'design',en:'Product & Design',zh:'產品與設計'},
] as const;
export function getCareerRole(slug:string) { return careerRoles.find(role=>role.id===slug); }
export function careerEmail(title:string) { return `mailto:info@ezeetech.tw?subject=${encodeURIComponent(`EZeeTech Careers - ${title}`)}`; }
