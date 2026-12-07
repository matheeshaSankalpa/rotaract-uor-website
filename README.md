# Rotaract Club of University of Ruhuna

A local, responsive React website built from the supplied club brief, project records, logo files, design references, and recovered authentic project photography. This is a frontend implementation; no server, database, authentication, or admin dashboard is implemented or implied.

## Run locally

Node.js 22.12+ is required. Node 24 was used for verification.

```powershell
npm.cmd install
npm.cmd run dev -- --port 5174
```

Open http://127.0.0.1:5174. On shells without PowerShell's npm script restriction, `npm` works in place of `npm.cmd`. The native Vite config loader avoids Windows sandbox directory traversal problems. Port 5173 was occupied in the development environment, so verification used 5174.

```powershell
npm.cmd run lint
npm.cmd test
npm.cmd run build
npm.cmd run preview -- --port 4173
npm.cmd run test:browser
npm.cmd run test:cursor
```

Browser tests require installed Chrome (`playwright` uses its `chrome` channel), and a running development server on 5174. Override with `TEST_BASE_URL`. Screenshots and the JSON report are written to ignored `test-results/`. See [QA_REPORT.md](QA_REPORT.md) for actual results and limits.

The additional cursor/fallback test uses the production preview on port 4173 by default. Set `TEST_BASE_URL` to test another running server. A full browser run and a targeted follow-up can be kept separate with `TEST_QUICK=1`; the latter skips route screenshots and width sweeps.

## Stack and design

React 19, Vite 7, Tailwind CSS 4 via its Vite plugin, React Router 7, Motion, Lucide React, React Hook Form, Zod, Three.js, and the exact `threejs-components@0.0.19` TubesCursor package. Locked compatible versions are in `package-lock.json`. Motion handles reveals, parallax, and filtering; a carousel and additional animation libraries were unnecessary.

The visual system uses self-hosted Poppins, near-black backgrounds, Pantone purple accents, editorial type, authentic photo compositions, and varied section layouts. CSS variables and Tailwind `@theme` tokens are in `src/styles/index.css`. Tailwind utility classes are used alongside the custom art direction. Official logo artwork is retained without recolouring or distortion; transparent empty margins are removed only from derived display copies.

## Structure

```text
src/
  components/       Shared navigation, footer, cards, gallery, forms, animation
  data/             Club, avenues, projects, board, news, gallery
  hooks/            Async collection loading and metadata
  pages/            Independently routed page templates
  services/api.js   Local/REST content and submission boundary
  styles/           Tailwind entry and responsive design system
  cursor.js         Isolated exact reference cursor implementation
public/
  assets/           Optimized original brand, project, and photo assets
  documents/        Public project overviews and proposal extracts
scripts/            Source audit, asset preparation, sitemap generation
tests/              Data integrity and browser QA
```

The original `Reference/`, `logo/`, `avenues/`, and use-case PDF remain intact. Audit renderings, recovered download originals, and extracted internal text stay in ignored `tmp/`; none are bundled. Private attendance sheets, committee spreadsheets, finance files, and individual contact lists are not published.

## Routes

`/`, `/about`, `/avenues`, `/avenues/:slug`, `/projects`, `/projects/:slug`, `/board`, `/news`, `/news/:slug`, `/gallery`, `/contact`, `/join`, and a catch-all not-found page. Unknown avenue, project, and news slugs have honest not-found states. News and board templates intentionally render empty states until approved data is added.

## Update content

- **Avenues:** edit `src/data/avenues.js`. Keep `id` and URL `slug` unique. Summaries should be verified; do not publish source notes as official missions. Set `image` and a meaningful `imageAlt` only when available. Detailed project content supplies avenue objectives/focus areas; unsupported history is omitted.
- **Projects:** add one record in `src/data/projects.js`, using an existing avenue slug. Essential fields: `id`, `slug`, `title`; the UI also expects `avenue`, `summary`, `description`, and a supported status when known. Optional details include objectives, activities, dates, location, images, gallery, team, partners, outcomes, expected outcomes, documents, and featured status. Project data is shared by the homepage, avenue pages, archive, and detail pages.
- **Statuses:** use only `ongoing`, `completed`, or `upcoming`. Confirm the latest club status manually; dates without years do not trigger automatic changes. `relatedAvenues` cross-links a single project without duplicating its record.
- **Board:** add approved records to `src/data/board.js`: `{ id, name, role, photo?, term?, bio?, avenue?, socialLinks? }`. Do not infer board positions from project committee spreadsheets. The current template displays name, role, photo, term, and biography; optional social profiles can be added when approved.
- **News:** add approved records to `src/data/news.js`: `{ id, slug, title, publicationDate?, category?, summary, content: string[], coverImage?, imageAlt?, photos?: [{src,alt}], relatedProject?, featured? }`. Listing supports category filtering and featured-first ordering.
- **Gallery:** edit `src/data/gallery.js`; every image must have descriptive alt text and a real project reference. Set project, avenue, and Rotary year for filters. Duplicate photo files and a photograph of a sign are omitted from the visible gallery.
- **Contacts:** set verified `email`, `phone`, and `socials: [{label,url}]` in `src/data/club.js`. No placeholder URLs are shown. Project team personal contact details have not been substituted for club contact channels.
- **Photos:** add optimized WebP files and smaller responsive copies in `public/assets/`. Preserve source photographs separately. Update data paths rather than page markup. Use the original supplied logo artwork for any brand changes.

Run `npm.cmd test` after data edits to catch broken assets, duplicate IDs/slugs, unsupported statuses, and invalid references.

## Cursor implementation

`TubesCursorEffect.jsx` mounts a decorative, same-origin iframe only for fine-pointer desktop users who allow motion. `cursor.html` is a second Vite entry; it bundles the exact local `threejs-components/build/cursors/tubes1.min.js` implementation. Its tubes and lighting use the approved purple palette. Pointer coordinates are forwarded from the hero without blocking links. Origin and source are checked before accepting messages.

The vendor source has anonymous bound listeners that its own disposal does not completely remove. An isolated browsing context contains those vendor resources; unmounting destroys the entire context. Host listeners and RAF are explicitly removed, and the frame calls the package's `dispose()` on pagehide. The vendor observes visibility/intersection to pause its loop. Mobile, touch, reduced-motion, and unavailable GPU environments retain the photograph-led hero with the native cursor. There is no substituted dot or particle cursor. The Three.js bundle is fetched only by the desktop home effect, not by interior pages.

## Forms and future MERN

Forms use React Hook Form + Zod, accessible errors, and explicit preview copy. With no API URL, valid input is checked in memory and nothing is transmitted, persisted, or presented as sent. Membership is an expression-of-interest preview; eligibility, fees, and process are unconfirmed. Use [BACKEND_INTEGRATION.md](BACKEND_INTEGRATION.md) for the REST boundary and remaining requirements.

## SEO and deployment

Each route updates its title, description, and Open Graph title/description. Self-hosted fonts and original brand favicon are included. Set `VITE_SITE_URL` to the confirmed origin for canonical and absolute image metadata. Run `node scripts/sitemap.mjs` with that environment variable **before** building to create sitemap/robots URLs. No deployment domain is invented.

Deploy `dist/` to an SPA-capable static host. `public/_redirects` covers Netlify-style fallback; configure equivalent `try_files $uri $uri/ /index.html` on nginx, or host-specific rewrites elsewhere. Preserve real asset files and the distinct `/cursor.html` entry. Test direct URLs and refreshes after deployment. For reliable search indexing and social card crawlers that do not execute JavaScript, add route prerendering or SSR before public launch. No site has been remotely deployed by this task.

Use `.env.example` for public build-time configuration. Frontend environment variables are visible to visitors; never put credentials or MongoDB connection strings in them.

Read [CONTENT_GAPS.md](CONTENT_GAPS.md) before treating this as a publication-ready official content release.
