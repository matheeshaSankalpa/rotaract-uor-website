import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { CirclePlus } from 'lucide-react';
export function Reveal({ children, className = '' }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: reduced ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function Button({ to, children, secondary = false, className = '', ...props }) {
  return (
    <Link
      to={to}
      className={`button ${secondary ? 'button-secondary' : ''} ${className}`}
      {...props}
    >
      {children}
      <CirclePlus size={19} strokeWidth={1.5} />
    </Link>
  );
}
export function Eyebrow({ children }) {
  return (
    <p className="eyebrow">
      <span />
      {children}
    </p>
  );
}
export function PageIntro({ eyebrow, title, accent, description }) {
  return (
    <section className="page-intro wrap">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1>
        {title}
        {accent && (
          <>
            <br />
            <em>{accent}</em>
          </>
        )}
      </h1>
      {description && <p className="intro-description">{description}</p>}
    </section>
  );
}
export function EmptyState({ title, description, to, label }) {
  return (
    <div className="empty-state">
      <span className="empty-mark" aria-hidden="true">
        ✳
      </span>
      <h2>{title}</h2>
      <p>{description}</p>
      {to && (
        <Button to={to} secondary>
          {label}
        </Button>
      )}
    </div>
  );
}
export function CollectionState({ loading, error, retry = true }) {
  if (loading)
    return (
      <div className="loading-state" role="status">
        Loading stories…
      </div>
    );
  if (error)
    return (
      <div className="empty-state" role="alert">
        <h2>Content is taking a moment.</h2>
        <p>{error.message}</p>
        {retry && (
          <button className="button" onClick={() => window.location.reload()}>
            Try again
          </button>
        )}
      </div>
    );
  return null;
}
export function Image({ src, alt, className = '', eager = false, ...props }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...props}
    />
  );
}
export function MembershipCTA() {
  return (
    <section className="membership-cta">
      <div className="wrap">
        <Eyebrow>A little courage. A world of possibility.</Eyebrow>
        <div className="cta-layout">
          <h2>
            Your next chapter.
            <br />
            <em>Our shared impact.</em>
          </h2>
          <div>
            <p>
              Bring your ideas, your energy, and your curiosity. Find your place in a community that
              turns care into action.
            </p>
            <Button to="/join">Find your place</Button>
          </div>
        </div>
        <span className="cta-word" aria-hidden="true">
          TOGETHER.
        </span>
      </div>
    </section>
  );
}
