import { useParams, Link } from 'react-router-dom';
import { MapPin, CalendarDays, Download } from 'lucide-react';
import { useCollection } from '../hooks/useCollection';
import { useMetadata } from '../hooks/useMetadata';
import { PageIntro, Image, Eyebrow, Button, CollectionState } from '../components/ui';
import ProjectCard, { statusLabels } from '../components/ProjectCard';
import MediaGallery from '../components/MediaGallery';
import NotFound from './NotFound';
export default function ProjectDetails() {
  const { slug } = useParams();
  const { data, loading, error } = useCollection('projects');
  const p = data.find((x) => x.slug === slug);
  useMetadata(p?.title || 'Project', p?.summary, p?.coverImage);
  if (loading || error) return <CollectionState loading={loading} error={error} />;
  if (!p) return <NotFound />;
  const related = data.filter((x) => x.avenue === p.avenue && x.id !== p.id).slice(0, 2);
  return (
    <>
      <PageIntro
        eyebrow={`${p.avenueName} / ${statusLabels[p.status]} project`}
        title={p.title}
        description={p.summary}
      />
      <div className="wrap">
        <div className="project-detail-meta">
          <Link to={`/avenues/${p.avenue}`}>{p.avenueName}</Link>
          <span className={`status status-${p.status}`}>{statusLabels[p.status]}</span>
          {p.location && (
            <span>
              <MapPin size={16} />
              {p.location}
            </span>
          )}
          {(p.dateLabel || p.timeline) && (
            <span>
              <CalendarDays size={16} />
              {p.dateLabel || p.timeline}
            </span>
          )}
        </div>
        {p.coverImage && (
          <div
            className={`project-cover ${p.coverImage.includes('uni-three') ? 'poster-cover' : ''}`}
          >
            <Image eager src={p.coverImage} alt={p.imageAlt} />
          </div>
        )}
      </div>
      <section className="section wrap project-body">
        <aside>
          <Eyebrow>Behind the project</Eyebrow>
          <h2>
            Purpose.
            <br />
            <em>People. Possibility.</em>
          </h2>
          <Button to="/contact?subject=Partnership%20enquiry" secondary>
            Support a project
          </Button>
        </aside>
        <article>
          <h2>Project overview</h2>
          <p>{p.description}</p>
          {[
            ['Objectives', p.objectives],
            ['Activities', p.activities],
            ['Progress & outcomes', p.outcomes],
            ['Expected outcomes', p.expectedOutcomes],
          ].map(
            ([label, items]) =>
              items?.length > 0 && (
                <div className="content-block" key={label}>
                  <h2>{label}</h2>
                  <ul>
                    {items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ),
          )}
          {p.partners?.length > 0 && (
            <div className="content-block">
              <h2>Project collaborators</h2>
              {p.partners.map((s) => (
                <p key={s}>{s}</p>
              ))}
            </div>
          )}
          {p.team?.length > 0 && (
            <div className="content-block">
              <h2>Project team</h2>
              {p.team.map((t) => (
                <p key={t.name}>
                  <strong>{t.name}</strong>
                  <br />
                  {t.role}
                </p>
              ))}
            </div>
          )}
          {p.documents?.length > 0 && (
            <div className="content-block">
              <h2>From the project file</h2>
              {p.documents.map((d) => (
                <a className="download-link" href={d.url} download key={d.url}>
                  <Download size={18} />
                  {d.label}
                  <span>PDF</span>
                </a>
              ))}
            </div>
          )}
          {p.sourceNote && <p className="content-note">{p.sourceNote}</p>}
        </article>
      </section>
      {p.gallery?.length > 0 && (
        <section className="section wrap">
          <Eyebrow>Moments that matter</Eyebrow>
          <h2 className="mb-10">From the project.</h2>
          <MediaGallery
            items={p.gallery.map((src, i) => ({
              id: src,
              src,
              thumbnail: src.replace('.webp', '-small.webp'),
              alt: `${p.title}: ${['Rotaractors together', 'School community gathering', 'Students and volunteers', 'The project venue', 'School team conversations', 'Rotaractors at the school', 'Outdoor fellowship', 'A moment of appreciation'][i]}`,
            }))}
          />
        </section>
      )}
      {related.length > 0 && (
        <section className="section wrap">
          <Eyebrow>Keep exploring</Eyebrow>
          <h2 className="mb-10">More from this avenue.</h2>
          <div className="featured-projects">
            {related.map((x) => (
              <ProjectCard key={x.id} project={x} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
