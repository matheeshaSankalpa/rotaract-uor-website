import { useEffect, useRef, useState } from 'react';
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ChevronUp, Plus } from 'lucide-react';
import { useCollection } from '../hooks/useCollection';
import { club } from '../data/club';

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/projects', 'Projects'],
  ['/board', 'Board'],
  ['/contact', 'Contact'],
];
export default function Layout() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const menuButton = useRef(null);
  const dropdown = useRef(null);
  const main = useRef(null);
  const { data: avenues } = useCollection('avenues');
  useEffect(() => {
    setOpen(false);
    if (dropdown.current) dropdown.current.open = false;
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (main.current) main.current.focus({ preventScroll: true });
  }, [pathname]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menuRef.current?.querySelector('a')?.focus();
    function handle(e) {
      if (e.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
      if (e.key === 'Tab') {
        const els = [...(menuRef.current?.querySelectorAll('a,button,summary') || [])].filter(
          (el) => el.getClientRects().length > 0,
        );
        const first = els?.[0],
          last = els?.[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener('keydown', handle);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', handle);
    };
  }, [open]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-wrap wrap">
          <Link className="brand" to="/" aria-label="Rotaract Club of University of Ruhuna home">
            <img
              src="/assets/logo-white.png"
              alt="Rotaract University of Ruhuna"
              width="213"
              height="74"
            />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/about">About</NavLink>
            <details
              className="avenue-dropdown"
              ref={dropdown}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  dropdown.current.open = false;
                  dropdown.current.querySelector('summary').focus();
                }
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
              }}
            >
              <summary className={pathname.startsWith('/avenues') ? 'active' : ''}>
                Avenues
                <ChevronDown size={14} />
              </summary>
              <div className="dropdown-panel">
                <Link to="/avenues" className="dropdown-title">
                  Discover our avenues <Plus size={16} />
                </Link>
                {avenues.map((a) => (
                  <Link key={a.slug} to={`/avenues/${a.slug}`}>
                    {a.name}
                  </Link>
                ))}
              </div>
            </details>
            {links.slice(2).map(([url, label]) => (
              <NavLink key={url} to={url}>
                {label}
              </NavLink>
            ))}
          </nav>
          <Link to="/join" className="nav-join">
            Join the movement
            <Plus size={17} />
          </Link>
          <button
            ref={menuButton}
            className="menu-toggle"
            aria-label="Open navigation"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(true)}
          >
            <Menu />
          </button>
        </div>
      </header>
      {open && (
        <div
          className="mobile-menu"
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          ref={menuRef}
        >
          <button
            className="menu-close"
            aria-label="Close navigation"
            onClick={() => {
              setOpen(false);
              menuButton.current?.focus();
            }}
          >
            <X />
          </button>
          <span className="eyebrow">Explore Ruhuna Rotaract</span>
          {links.map(([url, label]) => (
            <NavLink end={url === '/'} to={url} key={url}>
              {label}
            </NavLink>
          ))}
          <details>
            <summary>
              Avenues <ChevronDown size={20} />
            </summary>
            <Link to="/avenues">All avenues</Link>
            {avenues.map((a) => (
              <Link to={`/avenues/${a.slug}`} key={a.slug}>
                {a.name}
              </Link>
            ))}
          </details>
          <div className="mobile-secondary">
            <Link to="/news">News</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/join">Join us</Link>
          </div>
        </div>
      )}
      <main id="main" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      <footer>
        <div className="wrap">
          <div className="footer-top">
            <div className="footer-identity">
              <Link to="/">
                <img
                  src="/assets/logo-white.png"
                  width="240"
                  height="84"
                  alt="Rotaract University of Ruhuna"
                />
              </Link>
              <p>
                Different people. Shared purpose.
                <br />A better world starts with us.
              </p>
              <span>{club.location}</span>
            </div>
            <div>
              <h2>Explore</h2>
              {[
                ['/about', 'Our story'],
                ['/projects', 'Our projects'],
                ['/board', 'Our people'],
                ['/news', 'News & updates'],
                ['/gallery', 'Gallery'],
              ].map(([url, label]) => (
                <Link key={url} to={url}>
                  {label}
                </Link>
              ))}
            </div>
            <div>
              <h2>Our avenues</h2>
              {avenues.map((a) => (
                <Link key={a.slug} to={`/avenues/${a.slug}`}>
                  {a.name}
                </Link>
              ))}
            </div>
            <div>
              <h2>Get involved</h2>
              <Link to="/join">Become a member</Link>
              <Link to="/contact">Contact the club</Link>
              {club.email && <a href={`mailto:${club.email}`}>{club.email}</a>}
              {club.socials.map((s) => (
                <a key={s.url} href={s.url} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Rotaract Club of University of Ruhuna.</span>
            <span>Fellowship through service.</span>
            <button
              onClick={() =>
                window.scrollTo({
                  top: 0,
                  behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                    ? 'instant'
                    : 'smooth',
                })
              }
            >
              Back to top <ChevronUp size={16} />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
