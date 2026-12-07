import { useSearchParams } from 'react-router-dom';
import { Search, ChevronDown, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCollection } from '../hooks/useCollection';
import { useMetadata } from '../hooks/useMetadata';
import { PageIntro, EmptyState, CollectionState } from '../components/ui';
import ProjectCard from '../components/ProjectCard';
export default function Projects() {
  useMetadata(
    'Our projects',
    'Browse ongoing, completed, and upcoming projects from Ruhuna Rotaract. Filter by avenue or search for a project.',
  );
  const { data, loading, error } = useCollection('projects');
  const { data: avenues } = useCollection('avenues');
  const [params, setParams] = useSearchParams();
  const desiredParams = useRef(params);
  useEffect(() => {
    desiredParams.current = params;
  }, [params]);
  const status = params.get('status') || 'all',
    avenue = params.get('avenue') || 'all',
    search = params.get('q') || '';
  function update(key, value) {
    const next = new URLSearchParams(desiredParams.current);
    if (value === 'all' || !value) next.delete(key);
    else next.set(key, value);
    desiredParams.current = next;
    setParams(next, { replace: true, preventScrollReset: true });
  }
  function clearFilters() {
    desiredParams.current = new URLSearchParams();
    setParams(desiredParams.current, { replace: true, preventScrollReset: true });
  }
  const filtered = data.filter(
    (p) =>
      (status === 'all' || p.status === status) &&
      (avenue === 'all' || p.avenue === avenue || p.relatedAvenues?.includes(avenue)) &&
      p.title.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <PageIntro
        eyebrow="Purpose in practice"
        title="Small ideas."
        accent="Real-world change."
        description="Explore the projects connecting our people, our communities, and the causes we care about."
      />
      <section className="wrap section-bottom">
        <div className="project-controls">
          <div className="status-tabs" role="group" aria-label="Filter by status">
            {[
              ['all', 'All projects'],
              ['ongoing', 'Ongoing'],
              ['completed', 'Completed'],
              ['upcoming', 'Upcoming'],
            ].map(([s, label]) => (
              <button
                key={s}
                aria-pressed={status === s}
                className={status === s ? 'selected' : ''}
                onClick={() => update('status', s)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="filter-fields">
            <label className="select-wrap">
              <span className="sr-only">Filter by avenue</span>
              <select
                aria-label="Filter by avenue"
                value={avenue}
                onChange={(e) => update('avenue', e.target.value)}
              >
                <option value="all">All avenues</option>
                {avenues.map((a) => (
                  <option key={a.slug} value={a.slug}>
                    {a.name}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} />
            </label>
            <label className="search-wrap">
              <Search size={18} />
              <span className="sr-only">Search projects</span>
              <input
                type="search"
                value={search}
                onChange={(e) => update('q', e.target.value)}
                placeholder="Find a project"
              />
            </label>
          </div>
        </div>
        <div className="filter-summary">
          <span role="status">
            {!loading &&
              `${filtered.length} ${filtered.length === 1 ? 'project' : 'projects'} to discover`}
          </span>
          {params.size > 0 && (
            <button onClick={clearFilters}>
              Clear filters
              <X size={14} />
            </button>
          )}
        </div>
        <CollectionState loading={loading} error={error} />
        <motion.div className="project-grid" layout>
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {!loading && !error && filtered.length === 0 && (
          <EmptyState
            title="A fresh search, perhaps?"
            description="No projects match these filters. Try another avenue, status, or project name."
          />
        )}
        <p className="archive-note">
          Project statuses reflect the supplied club records. Dates marked as proposed or
          unconfirmed may change.
        </p>
      </section>
    </>
  );
}
