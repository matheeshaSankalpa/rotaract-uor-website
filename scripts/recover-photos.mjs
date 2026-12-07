import fs from 'node:fs/promises';
import sharp from 'sharp';
const html = await fs.readFile('tmp/audit/drive.html', 'utf8');
const raw = html.match(/_DRIVE_ivd'\]\s*=\s*'([^']+)'/)[1];
const decoded = raw
  .replace(/\\x([0-9a-f]{2})/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
  .replace(/\\\//g, '/');
const data = JSON.parse(decoded);
const entries = data[0].filter((x) => x[3] === 'image/jpeg');
await fs.mkdir('tmp/original-photos', { recursive: true });
const results = [];
for (let i = 0; i < entries.length; i += 4) {
  await Promise.all(
    entries.slice(i, i + 4).map(async (entry, j) => {
      const index = i + j;
      const res = await fetch(`https://drive.google.com/thumbnail?id=${entry[0]}&sz=w1800`);
      if (!res.ok) throw new Error(`${entry[2]} ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      await fs.writeFile(`tmp/original-photos/${entry[2]}`, buf);
      await sharp(buf)
        .rotate()
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 85 })
        .toFile(`public/assets/eduqour-${index}.webp`);
      await sharp(buf)
        .rotate()
        .resize({ width: 700, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(`public/assets/eduqour-${index}-small.webp`);
      results.push({
        index,
        file: entry[2],
        id: entry[0],
        source: 'EDUQOUR supplied photo-folder shortcut',
      });
    }),
  );
}
results.sort((a, b) => a.index - b.index);
await fs.writeFile('tmp/audit/recovered-photos.json', JSON.stringify(results, null, 2));
const tiles = await Promise.all(
  results.map(async (x, i) => ({
    input: await sharp(`public/assets/eduqour-${x.index}.webp`)
      .resize(320, 220, { fit: 'cover' })
      .png()
      .toBuffer(),
    left: (i % 4) * 320,
    top: Math.floor(i / 4) * 240,
  })),
);
await sharp({
  create: {
    width: 1280,
    height: Math.ceil(tiles.length / 4) * 240,
    channels: 3,
    background: '#191321',
  },
})
  .composite(tiles)
  .png()
  .toFile('tmp/audit/photos-sheet.png');
console.log('Recovered', results.length, 'authentic project photos.');
