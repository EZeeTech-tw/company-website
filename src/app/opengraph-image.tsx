import {readFile} from 'node:fs/promises';
import path from 'node:path';
export const alt = 'EZeeTech — Automotive composite engineering solutions';
export const size = {width:1200,height:630};
export const contentType = 'image/png';
export default async function Image() {
  const bytes = await readFile(path.join(process.cwd(),'public/social/ezeetech-automotive-brand-v4.png'));
  return new Response(bytes, {headers:{'Content-Type':contentType}});
}
