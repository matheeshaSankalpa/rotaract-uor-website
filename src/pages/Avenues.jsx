import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useCollection } from '../hooks/useCollection';
import { useMetadata } from '../hooks/useMetadata';
import { PageIntro, Image, Reveal, MembershipCTA, CollectionState } from '../components/ui';
export default function Avenues() {
  useMetadata(
    'Our avenues',
    'Explore community service, fellowship, environmental action, creativity, and digital citizenship through the avenues of Ruhuna Rotaract.',
  );
  const { data, loading, error } = useCollection('avenues');
  return (
    <>
      <PageIntro
        eyebrow="Find your kind of impact"
        title="Different interests."
        accent="One community."
        description="Whether you’re drawn to a cause, a creative idea, or a chance to grow, there’s an avenue to explore."
      />
      <section className="wrap avenue-list">
        <CollectionState loading={loading} error={error} />
        {data.map((a) => (
          <Reveal key={a.id}>
            <Link className={`avenue-row ${a.image ? 'has-image' : ''}`} to={`/avenues/${a.slug}`}>
              <div>
                <span className="eyebrow">{a.tagline}</span>
                <h2>{a.name}</h2>
                <p>{a.summary}</p>
                <span className="text-link">
                  Discover this avenue <Plus size={18} />
                </span>
              </div>
              {a.image ? (
                <Image src={a.image} alt={a.imageAlt} />
              ) : (
                <span className="avenue-row-symbol" aria-hidden="true">
                  ✳
                </span>
              )}
            </Link>
          </Reveal>
        ))}
      </section>
      <MembershipCTA />
    </>
  );
}
