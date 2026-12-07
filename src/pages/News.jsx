import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCollection } from '../hooks/useCollection';
import { useMetadata } from '../hooks/useMetadata';
import { PageIntro, EmptyState, CollectionState, Image } from '../components/ui';
export default function News() {
  useMetadata(
    'News & updates',
    'Follow confirmed club announcements, milestones, and stories from the Rotaract Club of University of Ruhuna.',
  );
  const { data, loading, error } = useCollection('news');
  const [category, setCategory] = useState('all');
  const categories = [...new Set(data.map((x) => x.category).filter(Boolean))];
  const items = data
    .filter((n) => category === 'all' || n.category === category)
    .sort(
      (a, b) =>
        Number(!!b.featured) - Number(!!a.featured) ||
        (b.publicationDate || '').localeCompare(a.publicationDate || ''),
    );
  return (
    <>
      <PageIntro
        eyebrow="From our community"
        title="New perspectives."
        accent="Shared stories."
        description="Announcements, milestones, and moments from Ruhuna Rotaract."
      />
      <section className="wrap section-bottom">
        <CollectionState loading={loading} error={error} />
        {categories.length > 0 && (
          <div className="status-tabs" aria-label="News categories">
            <button onClick={() => setCategory('all')} aria-pressed={category === 'all'}>
              All updates
            </button>
            {categories.map((c) => (
              <button key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
          </div>
        )}
        {items.length ? (
          <div className="project-grid">
            {items.map((n) => (
              <article key={n.slug}>
                {n.coverImage && <Image src={n.coverImage} alt={n.imageAlt || n.title} />}
                <p className="eyebrow">
                  {n.category}
                  {n.publicationDate && ` · ${n.publicationDate}`}
                  {n.featured && ' · Featured'}
                </p>
                <h2>
                  <Link to={`/news/${n.slug}`}>{n.title}</Link>
                </h2>
                <p>{n.summary}</p>
              </article>
            ))}
          </div>
        ) : (
          !loading &&
          !error && (
            <EmptyState
              title="The next chapter is on its way."
              description="Confirmed announcements will appear here. Explore our ongoing projects and the stories already taking shape."
              to="/projects?status=ongoing"
              label="Explore ongoing projects"
            />
          )
        )}
      </section>
    </>
  );
}
