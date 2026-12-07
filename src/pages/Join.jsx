import { PageIntro, Image, Eyebrow } from '../components/ui';
import { useMetadata } from '../hooks/useMetadata';
import EnquiryForm from '../components/forms/EnquiryForm';
export default function Join() {
  useMetadata(
    'Join our community',
    'Discover service, leadership, and fellowship with Ruhuna Rotaract. Preview the membership expression-of-interest form.',
  );
  return (
    <>
      <PageIntro
        eyebrow="Your people. Your possibility."
        title="Bring your curiosity."
        accent="Find your purpose."
        description="Make room for new friendships, meaningful service, and the kind of growth that happens when you show up."
      />
      <div className="wrap join-banner">
        <Image
          eager
          src="/assets/eduqour-0.webp"
          alt="Ruhuna Rotaractors together at a community project"
        />
        <div>
          <Eyebrow>There’s more to university.</Eyebrow>
          <h2>
            Make it
            <br />
            mean something.
          </h2>
        </div>
      </div>
      <section className="section wrap join-layout">
        <aside>
          <Eyebrow>Why get involved?</Eyebrow>
          <h2>
            Discover what
            <br />
            <em>you can become.</em>
          </h2>
          <div className="join-reasons">
            {[
              [
                'Lead by doing',
                'Build confidence and learn to work with others through hands-on projects.',
              ],
              ['Make a difference', 'Give your time and ideas to meaningful community service.'],
              [
                'Find your community',
                'Connect with people across faculties, campuses, and cultures.',
              ],
            ].map(([t, p]) => (
              <div key={t}>
                <h3>{t}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
          <p className="content-note">
            Membership eligibility, fees, and the application process are awaiting confirmation.
            This form is a preview for expressions of interest and does not create membership.
          </p>
        </aside>
        <EnquiryForm kind="membership" />
      </section>
    </>
  );
}
