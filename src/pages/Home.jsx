import { lazy, Suspense, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Plus, ChevronDown } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { useCollection } from '../hooks/useCollection';
import { useMetadata } from '../hooks/useMetadata';
import { Button, Eyebrow, Image, Reveal, MembershipCTA } from '../components/ui';
import ProjectCard from '../components/ProjectCard';
const TubesCursorEffect = lazy(() => import('../components/animation/TubesCursorEffect'));
export default function Home() {
  useMetadata('Fellowship through service', undefined, '/assets/eduqour-15.webp');
  const hero = useRef(null);
  const { data: avenues } = useCollection('avenues');
  const { data: projects } = useCollection('projects');
  const { data: news } = useCollection('news');
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 70]);
  return (
    <>
      <section className="home-hero" ref={hero}>
        <Suspense fallback={null}>
          <TubesCursorEffect targetRef={hero} />
        </Suspense>
        <div className="hero-inner wrap">
          <motion.div
            className="hero-copy"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Eyebrow>Rotaract Club of University of Ruhuna</Eyebrow>
            <h1>
              Young leaders.
              <br />
              Real service.
              <br />
              <em>Lasting change.</em>
            </h1>
            <div className="hero-description">
              <span className="hero-line" />
              <p>
                We’re a community of doers, dreamers, and changemakers. Together, we turn the
                smallest acts into something extraordinary.
              </p>
            </div>
            <div className="hero-actions">
              <Button to="/projects">Explore our impact</Button>
              <Link to="/about" className="text-link">
                Get to know us <Plus size={18} />
              </Link>
            </div>
            <div className="hero-footnote">
              <span>
                Rooted in Ruhuna.
                <br />
                Connected by purpose.
              </span>
              <span>
                Fellowship
                <br />
                through service.
              </span>
            </div>
          </motion.div>
          <motion.div className="hero-visual" style={{ y }}>
            <div className="photo-main">
              <Image
                eager
                src="/assets/eduqour-0.webp"
                srcSet="/assets/eduqour-0-small.webp 700w, /assets/eduqour-0.webp 1600w"
                sizes="(max-width: 700px) 85vw, 40vw"
                alt="Ruhuna Rotaractors smiling together at EDUQOUR 6.0"
              />
              <div className="photo-caption">
                <span>
                  GOOD PEOPLE.
                  <br />
                  GREATER POSSIBILITIES.
                </span>
                <span aria-hidden="true">✳</span>
              </div>
            </div>
            <Link to="/projects/eduqour-6-0" className="photo-small">
              <Image
                eager
                src="/assets/eduqour-19-small.webp"
                alt="Learning in action at EDUQOUR 6.0"
              />
              <span>
                Little moments.
                <br />
                Meaningful impact.
                <Plus size={17} />
              </span>
            </Link>
            <div className="photo-note">
              <span className="note-star" aria-hidden="true">
                ✳
              </span>
              <span>
                More than a club.
                <br />
                <strong>A place to belong.</strong>
              </span>
            </div>
            <span className="visual-side-label">SERVICE • LEADERSHIP • FELLOWSHIP</span>
          </motion.div>
        </div>
        <div className="hero-bottom wrap">
          <span>Small actions. Shared purpose. Real people.</span>
          <a href="#our-story">
            Discover what moves us <ChevronDown size={16} />
          </a>
        </div>
      </section>
      <div className="values-strip" aria-label="Our values">
        <span>Service with heart</span>
        <span aria-hidden="true">✳</span>
        <span>Lead with purpose</span>
        <span aria-hidden="true">✳</span>
        <span>Grow together</span>
        <span aria-hidden="true">✳</span>
        <span>Connect beyond borders</span>
        <span aria-hidden="true">✳</span>
      </div>
      <section className="section wrap story-section" id="our-story">
        <Reveal className="story-top">
          <Eyebrow>This is Ruhuna Rotaract</Eyebrow>
          <div>
            <h2>
              Different paths.
              <br />
              One shared <em>purpose.</em>
            </h2>
            <p>
              University brings us together. What we do next brings us closer. We’re undergraduates
              turning curiosity into leadership, friendships into fellowship, and ideas into
              meaningful service.
            </p>
            <Button to="/about" secondary>
              Our story, our spirit
            </Button>
          </div>
        </Reveal>
        <Reveal className="story-photo">
          <Image
            src="/assets/eduqour-15.webp"
            srcSet="/assets/eduqour-15-small.webp 700w, /assets/eduqour-15.webp 1600w"
            sizes="90vw"
            alt="The EDUQOUR school community and Rotaractors together"
          />
          <div>
            <span>THE BEST PART OF MAKING A DIFFERENCE?</span>
            <h3>
              The people you
              <br />
              make it with.
            </h3>
            <Link className="text-link" to="/gallery">
              Moments from our journey <Plus size={18} />
            </Link>
          </div>
        </Reveal>
        <div className="impact-story">
          <span>
            Impact is more
            <br />
            than a number.
          </span>
          <p>
            It’s a student seeing new possibilities. A friendship across campuses. A community
            feeling supported. Explore the work behind our purpose.
          </p>
          <Link to="/projects" className="round-link" aria-label="Explore our projects">
            <Plus />
          </Link>
        </div>
      </section>
      <section className="section avenue-home">
        <div className="wrap">
          <Reveal className="section-heading">
            <div>
              <Eyebrow>Find what moves you</Eyebrow>
              <h2>
                Many avenues.
                <br />
                <em>Endless possibility.</em>
              </h2>
            </div>
            <Button to="/avenues" secondary>
              Explore all avenues
            </Button>
          </Reveal>
          <div className="avenue-editorial-grid">
            {avenues.slice(0, 6).map((a, i) => (
              <Reveal key={a.slug} className={`avenue-tile avenue-tile-${i}`}>
                <Link to={`/avenues/${a.slug}`}>
                  {a.image && <Image src={a.image} alt={a.imageAlt} />}
                  <div className="avenue-tile-content">
                    <span className="avenue-kicker">{a.tagline}</span>
                    <h3>{a.name}</h3>
                    <p>{a.summary}</p>
                    <span className="tile-link">
                      Explore avenue
                      <Plus size={18} />
                    </span>
                  </div>
                  {!a.image && (
                    <span className="avenue-type" aria-hidden="true">
                      {['', '', 'WORLD', 'EARTH', 'CODE', ''][i]}
                    </span>
                  )}
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section wrap">
        <Reveal className="section-heading">
          <div>
            <Eyebrow>Purpose in practice</Eyebrow>
            <h2>
              Ideas into action.
              <br />
              <em>Action into impact.</em>
            </h2>
          </div>
          <Button to="/projects" secondary>
            See all projects
          </Button>
        </Reveal>
        <div className="featured-projects">
          {projects
            .filter((p) => p.featured)
            .slice(0, 4)
            .map((p) => (
              <Reveal key={p.id}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
        </div>
      </section>
      <section className="fellowship-section wrap">
        <Reveal className="fellowship-image">
          <Image
            src="/assets/eduqour-17.webp"
            alt="Ruhuna Rotaractors participating in an education session"
          />
        </Reveal>
        <Reveal className="fellowship-copy">
          <Eyebrow>The people behind the purpose</Eyebrow>
          <h2>
            Find your people.
            <br />
            <em>Become your best.</em>
          </h2>
          <p>
            Every project starts with people who care. Discover a community where there’s room for
            your ideas and space for you to grow.
          </p>
          <Button to="/board" secondary>
            Meet our leadership
          </Button>
          <Link to="/gallery" className="text-link">
            See our shared moments <Plus size={18} />
          </Link>
        </Reveal>
      </section>
      <section className="section wrap news-preview">
        <div>
          <Eyebrow>From our community</Eyebrow>
          <h2>The latest chapter.</h2>
        </div>
        {news.length ? (
          news.slice(0, 2).map((n) => (
            <Link key={n.slug} to={`/news/${n.slug}`}>
              <h3>{n.title}</h3>
              <p>{n.summary}</p>
            </Link>
          ))
        ) : (
          <div>
            <p>
              Our next stories are on their way. In the meantime, discover the projects bringing our
              community together.
            </p>
            <Link className="text-link" to="/news">
              News & updates <Plus size={18} />
            </Link>
          </div>
        )}
      </section>
      <MembershipCTA />
    </>
  );
}
