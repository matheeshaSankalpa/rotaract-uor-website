import { useCollection } from '../hooks/useCollection';
import { useMetadata } from '../hooks/useMetadata';
import { PageIntro, EmptyState, Image, CollectionState, MembershipCTA } from '../components/ui';
export default function Board() {
  useMetadata(
    'Board of Directors',
    'Meet the leadership behind the Rotaract Club of University of Ruhuna. Confirmed board introductions will be shared here.',
  );
  const { data, loading, error } = useCollection('board');
  return (
    <>
      <PageIntro
        eyebrow="Our people"
        title="Leading with care."
        accent="Growing together."
        description="Meet the people who help turn our shared purpose into action."
      />
      <div className="wrap board-photo">
        <Image
          eager
          src="/assets/fellowship.webp"
          alt="Ruhuna Rotaractors at a club transition meeting; group image, not a labelled board roster"
        />
        <p className="image-credit">
          A moment of club fellowship · From the supplied club document
        </p>
      </div>
      <section className="section wrap">
        <CollectionState loading={loading} error={error} />
        {data.length ? (
          <div className="board-grid">
            {data.map((m) => (
              <article key={m.id}>
                {m.photo && <Image src={m.photo} alt={m.name} />}
                <p className="eyebrow">{m.role}</p>
                <h2>{m.name}</h2>
                {m.term && <p>{m.term}</p>}
                {m.bio && <p>{m.bio}</p>}
              </article>
            ))}
          </div>
        ) : (
          !loading &&
          !error && (
            <EmptyState
              title="Our leadership story is coming."
              description="The confirmed Board of Directors and their introductions will be shared here. Until then, discover the projects bringing our community together."
              to="/projects"
              label="Explore our work"
            />
          )
        )}
      </section>
      <MembershipCTA />
    </>
  );
}
