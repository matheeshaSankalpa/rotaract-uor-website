import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { avenues } from '../src/data/avenues.js';
import { projects } from '../src/data/projects.js';
import { gallery } from '../src/data/gallery.js';
test('project identities are unique and all references resolve', () => {
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
  assert.equal(new Set(projects.map((p) => p.id)).size, projects.length);
  for (const p of projects) {
    assert.ok(avenues.some((a) => a.slug === p.avenue));
    assert.ok(['ongoing', 'completed', 'upcoming'].includes(p.status));
    for (const a of p.relatedAvenues || []) assert.ok(avenues.some((x) => x.slug === a));
  }
});
test('all published local assets and document links exist', () => {
  const paths = [
    ...projects.flatMap((p) => [
      p.coverImage,
      ...(p.gallery || []),
      ...(p.documents || []).map((d) => d.url),
    ]),
    ...avenues.map((a) => a.image),
    ...gallery.flatMap((g) => [g.src, g.thumbnail]),
  ].filter(Boolean);
  for (const path of paths) assert.ok(fs.existsSync(`public${path}`), path);
});
test('gallery entries link to real projects', () => {
  for (const g of gallery) assert.ok(projects.some((p) => p.slug === g.project));
});
test('IT Avenue is present and the duplicate cybersecurity project is published once', () => {
  assert.ok(avenues.some((a) => a.slug === 'it-avenue'));
  assert.equal(projects.filter((p) => p.slug === 'cyber-shield-2-0').length, 1);
});
