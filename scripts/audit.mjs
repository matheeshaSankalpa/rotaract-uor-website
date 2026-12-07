import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import { unzipSync } from 'fflate';
import ffmpeg from 'ffmpeg-static';
import { createCanvas } from '@napi-rs/canvas';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const out = 'tmp/audit';
await fs.mkdir(out, { recursive: true });
async function walk(dir) {
  const items = await fs.readdir(dir, { withFileTypes: true });
  return (
    await Promise.all(
      items.map((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : path.join(dir, e.name))),
    )
  ).flat();
}
const originals = [
  ...(await walk('avenues')),
  ...(await walk('logo')),
  ...(await walk('Reference')),
  'RotaSphere use cases.pdf',
];
await fs.writeFile(
  `${out}/inventory.json`,
  JSON.stringify(
    await Promise.all(originals.map(async (file) => ({ file, bytes: (await fs.stat(file)).size }))),
    null,
    2,
  ),
);
const pdfs = originals.filter((f) => f.endsWith('.pdf'));
for (const file of originals.filter((f) => f.endsWith('.zip'))) {
  const entries = unzipSync(new Uint8Array(await fs.readFile(file)));
  for (const [name, data] of Object.entries(entries)) {
    if (/\.pdf$/i.test(name) && /proposal|impact/i.test(name)) {
      const target = `${out}/${path.basename(name)}`;
      await fs.writeFile(target, data);
      pdfs.push(target);
    }
    if (/\.html$/i.test(name))
      await fs.appendFile(`${out}/archive-links.txt`, `${name}\n${Buffer.from(data).toString()}\n`);
  }
}
for (const file of pdfs) {
  const doc = await getDocument({
    data: new Uint8Array(await fs.readFile(file)),
    useSystemFonts: true,
  }).promise;
  let text = '';
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n);
    const content = await page.getTextContent();
    text +=
      `\n--- PAGE ${n} ---\n` + content.items.map((x) => x.str + (x.hasEOL ? '\n' : ' ')).join('');
    const vp = page.getViewport({ scale: 1 });
    const canvas = createCanvas(vp.width, vp.height);
    await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
    await fs.writeFile(
      `${out}/${path.basename(file, '.pdf')}-${n}.png`,
      canvas.toBuffer('image/png'),
    );
  }
  await fs.writeFile(`${out}/${path.basename(file)}.txt`, text);
}
const tiles = [];
for (const file of originals.filter((f) => /\.(png|jpe?g)$/i.test(f))) {
  const buff = await sharp(file)
    .resize(300, 220, { fit: 'contain', background: '#191321' })
    .flatten({ background: '#191321' })
    .png()
    .toBuffer();
  tiles.push({
    input: buff,
    left: (tiles.length % 4) * 300,
    top: Math.floor(tiles.length / 4) * 250,
  });
}
await sharp({
  create: {
    width: 1200,
    height: Math.ceil(tiles.length / 4) * 250,
    channels: 3,
    background: '#191321',
  },
})
  .composite(tiles)
  .png()
  .toFile(`${out}/contact-sheet.png`);
for (const file of originals.filter((f) => f.endsWith('.mp4'))) {
  execFileSync(
    ffmpeg,
    [
      '-y',
      '-ss',
      '2',
      '-i',
      file,
      '-frames:v',
      '1',
      '-vf',
      'scale=800:-1',
      `${out}/${path.basename(file)}.jpg`,
    ],
    { stdio: 'ignore' },
  );
}
console.log('Audited', originals.length, 'original files;', pdfs.length, 'PDFs rendered.');
