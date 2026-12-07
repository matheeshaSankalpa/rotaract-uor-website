import { avenues } from '../data/avenues';
import { projects } from '../data/projects';
import { board } from '../data/board';
import { news } from '../data/news';
import { gallery } from '../data/gallery';
const local = { avenues, projects, board, news, gallery };
const base = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
async function request(resource, options = {}) {
  const res = await fetch(`${base}/${resource}`, options);
  if (!res.ok) throw new Error('We couldn’t load this content. Please try again.');
  return res.json();
}
export const contentService = {
  async list(resource, signal) {
    if (!(resource in local)) throw new Error('Unknown collection');
    const data = base ? await request(resource, { signal }) : local[resource];
    if (!Array.isArray(data)) throw new Error('Unexpected content response.');
    return data;
  },
  async get(resource, slug, signal) {
    return base
      ? request(`${resource}/${encodeURIComponent(slug)}`, { signal })
      : local[resource]?.find((item) => item.slug === slug);
  },
};
export async function submitForm(resource, values) {
  if (!base)
    return {
      mode: 'demo',
      message:
        'Your details passed validation. Nothing has been sent or saved. Submissions will open when the club connects its service.',
    };
  return request(resource, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });
}
export const contactService = { submit: (values) => submitForm('contact', values) };
export const membershipService = { submit: (values) => submitForm('membership', values) };
