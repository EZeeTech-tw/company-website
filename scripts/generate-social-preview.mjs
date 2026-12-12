import fs from 'node:fs';
import sharp from 'sharp';
const out='public/social';
fs.mkdirSync(out,{recursive:true});
const logo=fs.readFileSync('public/news/EZeeTech logo_未去背 (1).png').toString('base64');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><linearGradient id="wash" x2="1" y2="1"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#edf3ff"/></linearGradient><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#2563eb" stroke-opacity=".06"/></pattern></defs>
<rect width="1200" height="630" fill="url(#wash)"/><rect x="700" width="500" height="630" fill="url(#grid)"/>
<circle cx="1080" cy="140" r="210" fill="none" stroke="#d9e5fc" stroke-width="1"/><circle cx="1080" cy="140" r="160" fill="none" stroke="#d9e5fc"/>
<image href="data:image/png;base64,${logo}" x="76" y="76" width="490" height="73"/>
<text x="76" y="275" font-family="Arial,sans-serif" font-weight="700" font-size="64" fill="#101d35">Automotive solutions.</text>
<text x="76" y="349" font-family="Arial,sans-serif" font-size="42" fill="#526783">Lighter structures. Engineered.</text>
<rect x="76" y="395" width="60" height="5" rx="2.5" fill="#2563eb"/>
<text x="76" y="450" font-family="Arial,sans-serif" font-size="25" fill="#526783">Composite Design · FEA · Prototyping</text>
<path d="M76 500H1124" stroke="#d6e1f2"/>
<text x="76" y="556" font-family="Arial,sans-serif" font-weight="700" font-size="27" fill="#172b4d">Composita</text>
<text x="280" y="556" font-family="Arial,sans-serif" font-size="24" fill="#526783">Composite engineering for mobility</text>
<text x="1124" y="556" text-anchor="end" font-family="Arial,sans-serif" font-size="22" fill="#2563eb">ezeetech.tw</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile(out+'/ezeetech-automotive-v3.png');
console.log('Generated 1200 × 630 social preview');
