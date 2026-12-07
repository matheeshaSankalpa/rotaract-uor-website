import { useParams, Link } from 'react-router-dom';
import { useCollection } from '../hooks/useCollection';
import { useMetadata } from '../hooks/useMetadata';
import { PageIntro, Image, CollectionState } from '../components/ui';
import MediaGallery from '../components/MediaGallery';
import NotFound from './NotFound';
export default function NewsDetails() {
  const { slug } = useParams();
  const { data, loading, error } = useCollection('news');
  const n = data.find((x) => x.slug === slug);
  useMetadata(n?.title || 'News article', n?.summary);
  if (loading || error) return <CollectionState loading={loading} error={error} />;
  if (!n) return <NotFound />;
  return (
    <>
      <PageIntro
        eyebrow={`${n.category || 'Club update'}${n.publicationDate ? ' · ' + n.publicationDate : ''}`}
        title={n.title}
        description={n.summary}
      />
      <article className="wrap article-body">
        {n.coverImage && <Image eager src={n.coverImage} alt={n.imageAlt || n.title} />}
        <div className="article-copy">
          {(Array.isArray(n.content) ? n.content : [n.content]).filter(Boolean).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        {n.photos?.length > 0 && <MediaGallery items={n.photos} />}
        {n.relatedProject && (
          <Link to={`/projects/${n.relatedProject}`} className="button">
            Explore the related project
          </Link>
        )}
      </article>
    </>
  );
}
