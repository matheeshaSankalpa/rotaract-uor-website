import fs from 'node:fs/promises';
import { PDFDocument } from 'pdf-lib';
import { createCanvas } from '@napi-rs/canvas';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
const source = await PDFDocument.load(
  await fs.readFile('tmp/audit/Uni Three 4.0 Partnership proposal.pdf'),
);
const output = await PDFDocument.create();
for (const page of await output.copyPages(source, [0, 1, 2, 3, 4, 5, 6, 7])) output.addPage(page);
output.setTitle('UNI-THREE 4.0 - Partnership proposal (public extract)');
output.setAuthor('Rotaract Club of University of Ruhuna');
const bytes = await output.save();
await fs.writeFile('public/documents/uni-three-partnership.pdf', bytes);
const doc = await getDocument({ data: bytes, useSystemFonts: true }).promise;
let text = '';
for (let i = 1; i <= doc.numPages; i++) {
  const page = await doc.getPage(i);
  const content = await page.getTextContent();
  text += content.items.map((x) => x.str).join(' ');
  const vp = page.getViewport({ scale: 1 });
  const canvas = createCanvas(vp.width, vp.height);
  await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
  await fs.writeFile(`tmp/audit/public-proposal-${i}.png`, canvas.toBuffer('image/png'));
}
if (/@|071 770|075 416|CONTACT US/.test(text))
  throw new Error('Unexpected contact information in public extract');
console.log(`Verified ${doc.numPages}-page public proposal extract; no contact pages.`);
