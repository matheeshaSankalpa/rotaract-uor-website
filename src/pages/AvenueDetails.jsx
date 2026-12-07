import { useParams, Link } from 'react-router-dom';
import { useCollection } from '../hooks/useCollection';
import { useMetadata } from '../hooks/useMetadata';
import {
  PageIntro,
  Eyebrow,
  Image,
  EmptyState,
  CollectionState,
  MembershipCTA,
} from '../components/ui';
import ProjectCard from '../components/ProjectCard';
import NotFound from './NotFound';
export default function AvenueDetails() {
  const { slug } = useParams();
  const { data: avenues, loading, error } = useCollection('avenues');
  const ps = useCollection('projects');
  const avenue = avenues.find((a) => a.slug === slug);
  useMetadata(avenue?.name || 'Avenue', avenue?.summary);
  if (loading || error) return <CollectionState loading={loading} error={error} />;
  if (!avenue) return <NotFound />;
  const projects = ps.data.filter((p) => p.avenue === slug || p.relatedAvenues?.includes(slug));
  return (
    <>
      <PageIntro
        eyebrow="Our avenues"
        title={avenue.name}
        accent={avenue.tagline}
        description={avenue.description || avenue.summary}
      />
      {avenue.image && (
        <div className="wrap avenue-banner">
          <Image eager src={avenue.image} alt={avenue.imageAlt} />
        </div>
      )}
      {avenue.focus.length > 0 && (
        <section className="section wrap editorial-split">
          <Eyebrow>What we focus on</Eyebrow>
          <div className="focus-list">
            {avenue.focus.map((f) => (
              <h2 key={f}>{f}</h2>
            ))}
          </div>
        </section>
      )}
      {avenue.leadership?.length > 0 && (
        <section className="wrap avenue-leadership">
          <Eyebrow>People behind the avenue</Eyebrow>
          <div className="avenue-leaders">
            {avenue.leadership.map((leader) => (
              <div key={leader.name}>
                <h2>{leader.name}</h2>
                <p>{leader.role}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      <section className="section wrap">
        <CollectionState loading={ps.loading} error={ps.error} />
        {!ps.loading && !ps.error && !projects.length && (
          <EmptyState
            title="The next story starts here."
            description="Project details for this avenue will be shared once confirmed."
            to="/join"
            label="Find your place"
          />
        )}
        {['ongoing', 'completed', 'upcoming'].map((status) => {
          const items = projects.filter((p) => p.status === status);
          return (
            items.length > 0 && (
              <div className="avenue-project-group" key={status}>
                <div className="section-heading">
                  <h2 className="small-heading">
                    {status[0].toUpperCase() + status.slice(1)} Projects
                  </h2>
                  <Link to={`/projects?avenue=${slug}&status=${status}`} className="text-link">
                    Explore in project archive
                  </Link>
                </div>
                <div className="project-grid">
                  {items.map((p) => (
                    <ProjectCard project={p} key={p.id} />
                  ))}
                </div>
              </div>
            )
          );
        })}
      </section>
      <MembershipCTA />
    </>
  );
}
