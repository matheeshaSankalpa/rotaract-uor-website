import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useCollection } from '../hooks/useCollection';
import { useMetadata } from '../hooks/useMetadata';
import { PageIntro, CollectionState, EmptyState } from '../components/ui';
import MediaGallery from '../components/MediaGallery';
export default function Gallery() {
  useMetadata(
    'Our gallery',
    'Explore authentic photographs of Ruhuna Rotaractors, community learning, and shared moments from EDUQOUR 6.0.',
  );
  const { data, loading, error } = useCollection('gallery');
  const [project, setProject] = useState('all');
  const [avenue, setAvenue] = useState('all');
  const [year, setYear] = useState('all');
  const projects = [...new Map(data.map((m) => [m.project, m.projectTitle])).entries()];
  const avenues = [...new Set(data.map((m) => m.avenue))];
  const years = [...new Set(data.map((m) => m.year))];
  const filtered = data.filter(
    (m) =>
      (project === 'all' || m.project === project) &&
      (avenue === 'all' || m.avenue === avenue) &&
      (year === 'all' || m.year === year),
  );
  return (
    <>
      <PageIntro
        eyebrow="Life in Rotaract"
        title="You had to be there."
        accent="Here’s a little glimpse."
        description="The people, places, and shared moments behind our work."
      />
      <section className="wrap section-bottom">
        <div className="gallery-filters">
          <label className="select-wrap">
            <span className="sr-only">Filter gallery by project</span>
            <select
              aria-label="Filter gallery by project"
              value={project}
              onChange={(e) => setProject(e.target.value)}
            >
              <option value="all">All projects</option>
              {projects.map(([id, title]) => (
                <option value={id} key={id}>
                  {title}
                </option>
              ))}
            </select>
            <ChevronDown size={16} />
          </label>
          <label className="select-wrap">
            <span className="sr-only">Filter gallery by avenue</span>
            <select
              aria-label="Filter gallery by avenue"
              value={avenue}
              onChange={(e) => setAvenue(e.target.value)}
            >
              <option value="all">All avenues</option>
              {avenues.map((id) => (
                <option value={id} key={id}>
                  {id
                    .split('-')
                    .map((w) => w[0].toUpperCase() + w.slice(1))
                    .join(' ')}
                </option>
              ))}
            </select>
            <ChevronDown size={16} />
          </label>
          <label className="select-wrap">
            <span className="sr-only">Filter gallery by Rotary year</span>
            <select
              aria-label="Filter gallery by Rotary year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              <option value="all">All Rotary years</option>
              {years.map((y) => (
                <option value={y} key={y}>
                  {y}
                </option>
              ))}
            </select>
            <ChevronDown size={16} />
          </label>
          <p role="status">{filtered.length} shared moments</p>
        </div>
        <CollectionState loading={loading} error={error} />
        {filtered.length > 0 ? (
          <MediaGallery key={`${project}-${avenue}-${year}`} items={filtered} />
        ) : (
          !loading &&
          !error && (
            <EmptyState
              title="A moment in the making."
              description="No images match these filters yet."
            />
          )
        )}
      </section>
    </>
  );
}
