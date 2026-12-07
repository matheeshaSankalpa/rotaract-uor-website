import fs from 'node:fs/promises';
import sharp from 'sharp';
import { unzipSync } from 'fflate';
await fs.mkdir('public/assets', { recursive: true });
// Preserve the complete artwork and its original aspect ratio; only empty transparent margin is removed.
await sharp('logo/Rotaract Logo_white.png')
  .trim()
  .resize({ width: 640 })
  .png()
  .toFile('public/assets/logo-white.png');
await sharp('logo/Rotaract Logo_pink.png')
  .trim()
  .resize({ width: 640 })
  .png()
  .toFile('public/assets/logo-pink.png');
// The full approved identity is retained inside the favicon rather than inventing a wheel.
await sharp('logo/Rotaract Logo_white.png')
  .trim()
  .resize(64, 64, { fit: 'contain', background: '#0D0914' })
  .png()
  .toFile('public/assets/favicon.png');
const pairs = [
  ['tmp/audit/Impact Report- Eduqour 6.0-1.png', 'eduqour.webp'],
  ['tmp/audit/Uni Three 4.0 Project Proposal-1.png', 'uni-three-proposal.webp'],
  [
    'avenues/Public Relation/Ongoing Projects/Pixora/Project flyers/IMG-20261022-WA0052.jpg',
    'pixora.webp',
  ],
];
for (const [source, name] of pairs)
  await sharp(source)
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 85 })
    .toFile(`public/assets/${name}`);
// Authentic campus and group photographs embedded in the club's supplied documents.
await sharp('tmp/audit/Uni Three 4.0 Project Proposal-1.png')
  .extract({ left: 204, top: 473, width: 184, height: 160 })
  .resize({ width: 1000 })
  .webp({ quality: 90 })
  .toFile('public/assets/ruhuna-campus.webp');
await sharp('tmp/audit/Impact Report- Eduqour 6.0-5.png')
  .extract({ left: 506, top: 286, width: 277, height: 151 })
  .resize({ width: 1100 })
  .webp({ quality: 90 })
  .toFile('public/assets/fellowship.webp');
await sharp('tmp/audit/Uni Three 4.0 Project Proposal-1.png')
  .extract({ left: 402, top: 473, width: 184, height: 160 })
  .resize({ width: 800 })
  .webp({ quality: 85 })
  .toFile('public/assets/peradeniya.webp');
// Public summaries contain no member contact lists or internal finance sheets.
await fs.mkdir('public/documents', { recursive: true });
for (const [source, name] of [
  [
    'avenues/Club service/Ongoing Projects/UNI THREE 4.0/UNI THREE 4.0 Project Information.pdf',
    'uni-three-information.pdf',
  ],
  ['avenues/Community Service/Upcoming Projects/Athena 2.0/Athena 2.0.pdf', 'athena-overview.pdf'],
  [
    'avenues/Environmental/Ongoing Projects/GROOTS 3.0/Project Information .pdf',
    'groots-overview.pdf',
  ],
])
  await fs.copyFile(source, `public/documents/${name}`);
// Read every archive entry without publishing private attendance or committee records.
const zip = unzipSync(
  new Uint8Array(
    await fs.readFile('avenues/Club service/Ongoing Projects/UNI THREE 4.0/UNI THREE 4.0.zip'),
  ),
);
const intro = Object.entries(zip).find(([name]) => name.endsWith('2 Introduction_.jpg'));
if (intro)
  await sharp(Buffer.from(intro[1]))
    .resize({ width: 1000 })
    .webp({ quality: 85 })
    .toFile('public/assets/uni-three.webp');
console.log('Prepared optimized original assets.');
