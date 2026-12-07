import { useSearchParams, Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { PageIntro, Eyebrow } from '../components/ui';
import { useMetadata } from '../hooks/useMetadata';
import { club } from '../data/club';
import EnquiryForm from '../components/forms/EnquiryForm';
export default function Contact() {
  useMetadata(
    'Contact us',
    'Explore project and partnership enquiries with the Rotaract Club of University of Ruhuna. The contact form is currently in preview mode.',
  );
  const [params] = useSearchParams();
  return (
    <>
      <PageIntro
        eyebrow="Good things start with hello"
        title="An idea. A question."
        accent="A new connection."
        description="Interested in a project, a partnership, or becoming part of our community? Start here."
      />
      <section className="wrap contact-layout section-bottom">
        <aside>
          <Eyebrow>Find us at Ruhuna</Eyebrow>
          <h2>
            Let’s make
            <br />
            <em>something matter.</em>
          </h2>
          <div className="contact-location">
            <MapPin size={23} />
            <p>{club.location}</p>
          </div>
          {club.email && (
            <a className="text-link" href={`mailto:${club.email}`}>
              {club.email}
            </a>
          )}
          {club.phone && (
            <a className="text-link" href={`tel:${club.phone}`}>
              {club.phone}
            </a>
          )}
          <p className="contact-note">
            Official club contact channels will be listed here once confirmed.
          </p>
          <div className="contact-avenues">
            <h3>Thinking about a partnership?</h3>
            <p>
              Explore our project overviews to find a cause that connects with your organisation.
            </p>
            <Link className="text-link" to="/projects">
              Discover our projects
            </Link>
          </div>
        </aside>
        <EnquiryForm subject={params.get('subject') || ''} />
      </section>
    </>
  );
}
