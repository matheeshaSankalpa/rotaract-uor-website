import { PageIntro, Image, Eyebrow, MembershipCTA, Button, Reveal } from '../components/ui';
import { club } from '../data/club';
import { useMetadata } from '../hooks/useMetadata';
export default function About() {
  useMetadata('Our story', club.description);
  return (
    <>
      <PageIntro
        eyebrow="Our story"
        title="A shared purpose."
        accent="A world of possibility."
        description={club.description}
      />
      <div className="wrap about-banner">
        <Image
          eager
          src="/assets/eduqour-15.webp"
          alt="Students, teachers, and Ruhuna Rotaractors together at EDUQOUR"
        />
      </div>
      <section className="section wrap editorial-split">
        <Eyebrow>Who we are</Eyebrow>
        <div>
          <h2>
            Growing as leaders.
            <br />
            <em>Showing up for others.</em>
          </h2>
          <p>
            Our club brings together undergraduates from different faculties at the University of
            Ruhuna. Through service projects, interactive learning, and collaboration, members gain
            practical experience in teamwork, event management, and community engagement.
          </p>
          <p>
            We operate under {club.district}, connecting our work in Sri Lanka with the wider
            Rotaract community. “{club.motto}” guides the way we learn, contribute, and build
            relationships.
          </p>
          <Button to="/avenues" secondary>
            Discover our avenues
          </Button>
        </div>
      </section>
      <section className="section wrap">
        <div className="section-heading">
          <Eyebrow>What connects us</Eyebrow>
          <h2>
            A little care.
            <br />
            <em>A lasting connection.</em>
          </h2>
        </div>
        <div className="values-editorial">
          {[
            ['Service', 'Contributing our time and skills to needs in the community.'],
            ['Leadership', 'Learning to listen, work together, and take responsibility.'],
            ['Fellowship', 'Building connections across faculties, universities, and cultures.'],
          ].map(([title, text]) => (
            <Reveal key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <MembershipCTA />
    </>
  );
}
